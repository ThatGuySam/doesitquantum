import { afterEach, expect, test } from "bun:test"
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { parse } from "yaml"

const repo = new URL("..", import.meta.url).pathname
const roots: string[] = []
afterEach(() => {
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true })
})

// Git hooks export GIT_DIR and GIT_INDEX_FILE, which would redirect these fixtures.
const env = Object.fromEntries(Object.entries(process.env).filter(([name]) => !name.startsWith("GIT_")))

function git(root: string, ...args: string[]): string {
  const result = Bun.spawnSync(["git", "-c", "user.name=Fixture", "-c", "user.email=fixture@example.com",
    "-c", "commit.gpgsign=false", "-c", "core.hooksPath=/dev/null", ...args], { cwd: root, env })
  if (result.exitCode !== 0) throw new Error(result.stderr.toString())
  return result.stdout.toString().trim()
}

function put(root: string, path: string, text = "text\n") {
  mkdirSync(dirname(join(root, path)), { recursive: true })
  writeFileSync(join(root, path), text)
}

// Use the installed selector except when injecting failures.
function fixture(selector = readFileSync(join(repo, "scripts/ci-scope.mjs"), "utf8")) {
  const root = mkdtempSync(join(tmpdir(), "verify-scope-"))
  roots.push(root)
  mkdirSync(join(root, "scripts"))
  cpSync(join(repo, "scripts/verify-scope.mjs"), join(root, "scripts/verify-scope.mjs"))
  put(root, "scripts/ci-scope.mjs", selector)
  put(root, "catalog/npm/existing.md", "one\ntwo\nthree\n")
  git(root, "init", "-q")
  git(root, "add", ".")
  git(root, "commit", "-qm", "base")
  return { root, base: git(root, "rev-parse", "HEAD") }
}

function scope(root: string, ...args: string[]) {
  const result = Bun.spawnSync(["node", "scripts/verify-scope.mjs", ...args], { cwd: root, env })
  return { code: result.exitCode, out: result.stdout.toString().trim() }
}

test.each([
  ["README.md", "docs"],
  ["docs/setup.txt", "docs"],
  ["docs/SKILL.md", "full"],
  ["docs/requirements.txt", "full"],
  ["docs/catalog/npm.md", "docs"],
  [".github/PULL_REQUEST_TEMPLATE.md", "docs"],
  ["packages/scanner/docs/notes.md", "docs"],
  ["plugins/claude-code/README.md", "docs"],
  ["catalog/npm/axios.md", "full"],
  ["packages/updater/tests/fixtures/catalog/npm/axios.md", "full"],
  ["observations/notes.md", "full"],
  ["lists/notes.md", "full"],
  ["unknown/notes.md", "full"],
])("classifies %s as %s for commits and the index", (path, expected) => {
  const { root, base } = fixture()
  put(root, path)
  git(root, "add", ".")
  expect(scope(root, "--staged")).toEqual({ code: 0, out: expected })
  git(root, "commit", "-qm", "change")
  expect(scope(root, "--base", base)).toEqual({ code: 0, out: expected })
})

test("a catalog entry moved into docs is full", () => {
  const { root, base } = fixture()
  mkdirSync(join(root, "docs"))
  git(root, "mv", "catalog/npm/existing.md", "docs/existing.md")
  git(root, "commit", "-qm", "move")
  expect(scope(root, "--base", base).out).toBe("full")
})

test.each([
  "catalog/npm/existing.md",
  "packages/updater/tests/fixtures/catalog/npm/whitespace.md",
  "packages/scanner/eval/example.md",
  "docs/guide.md",
])("only checks prose whitespace for %s", (path) => {
  const { root, base } = fixture()
  const expected = path.startsWith("docs/") ? { code: 1, out: "" } : { code: 0, out: "full" }
  put(root, path, "hard break  \n")
  git(root, "add", ".")
  expect(scope(root, "--staged")).toEqual(expected)
  git(root, "commit", "-qm", "whitespace")
  expect(scope(root, "--base", base)).toEqual(expected)
})

test("an empty or unreadable range is full", () => {
  const { root, base } = fixture()
  for (const value of [base, "", "0".repeat(40), "--output=x"]) {
    expect(scope(root, "--base", value)).toEqual({ code: 0, out: "full" })
  }
})

test("runs the staged path, rejects partial edits and propagates a check failure", () => {
  const { root } = fixture()
  put(root, "package.json", JSON.stringify({ scripts: {
    "readme:check": "echo readme",
    verify: "echo suite && exit 17",
  } }))
  put(root, "README.md")
  git(root, "add", "README.md")
  expect(scope(root, "--staged", "--run")).toEqual({ code: 0, out: "docs\nreadme" })
  put(root, "README.md", "unstaged\n")
  expect(scope(root, "--staged", "--run")).toEqual({ code: 1, out: "docs" })
  git(root, "add", ".")
  expect(scope(root, "--staged", "--run")).toEqual({ code: 17, out: "full\nsuite" })
})

test("never lowers a full or unexpected selector result", () => {
  for (const output of ["full", "", "docs\\nfull"]) {
    const { root, base } = fixture(`console.log("${output}")`)
    put(root, "README.md")
    git(root, "add", ".")
    git(root, "commit", "-qm", "docs")
    expect(scope(root, "--base", base)).toEqual({ code: 0, out: "full" })
  }
})

test("a selector failure or wrong arguments fail without printing a scope", () => {
  const { root, base } = fixture('console.log("docs"); process.exit(1)')
  put(root, "README.md")
  git(root, "add", ".")
  git(root, "commit", "-qm", "docs")
  expect(scope(root, "--base", base)).toEqual({ code: 1, out: "" })
  expect(scope(root)).toEqual({ code: 2, out: "" })
  rmSync(join(root, "scripts/ci-scope.mjs"))
  expect(scope(root, "--base", base)).toEqual({ code: 1, out: "" })
})

const FULL = "steps.scope.outputs.scope != 'docs'"
const DOCS = "steps.scope.outputs.scope == 'docs'"
type Step = {
  id?: string
  if?: string
  run?: string
  env?: Record<string, string>
  with?: Record<string, unknown>
  "continue-on-error"?: boolean
}
type Job = { name: string; if?: string; steps: Step[] }
const workflow = parse(readFileSync(join(repo, ".github/workflows/validate.yml"), "utf8")) as {
  on: Record<string, unknown>
  concurrency: { group: string }
  jobs: { validate: Job; scanner: Job }
}

test("the workflow always reports both required jobs", () => {
  expect(workflow.on).toEqual({ pull_request: null, push: { branches: ["main"] } })
  const jobs = Object.values(workflow.jobs)
  expect(jobs.map(({ name }) => name)).toEqual(["Catalog validation", "Native and browser scanner"])
  for (const job of jobs) {
    expect(job.if).toBeUndefined()
    const [checkout, selector] = job.steps
    expect(checkout?.with?.["fetch-depth"]).toBe(0)
    expect(selector?.id).toBe("scope")
    expect(selector?.if).toBeUndefined()
    expect(selector?.run).toContain("case \"$scope\" in docs|full)")
    expect(selector?.env?.BASE).toBe("${{ github.event.pull_request.base.sha || github.event.before }}")
    expect(job.steps.some((step) => step["continue-on-error"])).toBe(false)
  }
  // Each push checks only its own range, so a later push must not cancel it.
  expect(workflow.concurrency.group).toContain("|| github.run_id")
})

test("docs changes skip only the heavy steps and keep the README check", () => {
  const { validate, scanner } = workflow.jobs
  expect(validate.steps.find((step) => step.run === "bun run verify")?.if).toBe(FULL)
  expect(validate.steps.find((step) => step.run === "bun run readme:check")?.if).toBe(DOCS)
  const install = validate.steps.find((step) => step.run?.includes("bun install"))
  expect(install?.run).toContain("test -s bun.lock")
  expect(install?.if).toBeUndefined()
  expect(validate.steps.filter((step) => step.if)).toHaveLength(3)
  expect(scanner.steps.slice(2).every((step) => step.if === FULL)).toBe(true)
})
