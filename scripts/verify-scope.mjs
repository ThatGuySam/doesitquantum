// Decide whether a change needs the full checks or only the documentation checks.
//
//   node scripts/verify-scope.mjs --base SHA [--run]
//   node scripts/verify-scope.mjs --staged [--run]
//
// Prints "docs" or "full". With --run, also runs the matching local checks.
// ci-scope.mjs classifies by file type. Catalog entries and some test fixtures
// are data stored as Markdown, so only known prose locations may stay "docs".
import { spawnSync } from "node:child_process"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const PROSE = [
  /^[^/]+$/,
  /^docs\/.+/,
  /^\.github\/.+/,
  /^packages\/[^/]+\/(?:README\.md|docs\/.+)$/,
  /^packages\/scanner\/eval\/README\.md$/,
  /^plugins\/(?:[^/]+\/)*README\.md$/,
]

const args = process.argv.slice(2)
const run = args.at(-1) === "--run"
if (run) args.pop()
const staged = args.length === 1 && args[0] === "--staged"
if (!staged && !(args.length === 2 && args[0] === "--base")) {
  console.error("Usage: node scripts/verify-scope.mjs --base SHA|--staged [--run]")
  process.exit(2)
}

// The portable selector checks prose whitespace. Data and fixtures may
// deliberately contain trailing spaces, so route those to verification first.
const paths = changedPaths()
const scope = paths.length && paths.every((path) => PROSE.some((pattern) => pattern.test(path)))
  ? selectScope() : "full"
console.log(scope)
if (run) {
  // Bun reads the working tree. A later edit cannot vouch for the staged file.
  if (staged && paths.length && spawnSync("git", [
    "--literal-pathspecs", "diff", "--no-ext-diff", "--no-textconv", "--quiet", "--", ...paths,
  ], { timeout: 30_000 }).status !== 0) {
    console.error("Cannot verify partially staged files. Check the unstaged edits in the same paths.")
    process.exit(1)
  }
  const result = spawnSync("bun", ["run", scope === "docs" ? "readme:check" : "verify"], { stdio: "inherit" })
  process.exitCode = result.status ?? 1
}

function selectScope() {
  const selector = spawnSync(
    process.execPath,
    [join(dirname(fileURLToPath(import.meta.url)), "ci-scope.mjs"), ...args],
    { encoding: "utf8", timeout: 65_000 },
  )
  process.stderr.write(selector.stderr ?? "")
  if (selector.status !== 0) {
    process.stderr.write(selector.stdout ?? "")
    console.error("Scope selection failed.")
    process.exit(1)
  }
  return selector.stdout.trim() === "docs" ? "docs" : "full"
}

function changedPaths() {
  if (!staged && (!/^[a-f0-9]{40}$/.test(args[1]) || /^0+$/.test(args[1]))) return []
  // Without rename detection, a move out of the catalog also lists the old path.
  const range = staged ? ["--cached"] : [args[1], "HEAD"]
  const diff = spawnSync("git", ["diff", "--name-only", "--no-renames", "--no-relative", "--no-ext-diff",
    "--no-textconv", "--ignore-submodules=none", "-z", ...range, "--"], {
    encoding: "utf8",
    maxBuffer: 1024 * 1024,
    timeout: 30_000,
  })
  if (diff.error || diff.status !== 0 || !diff.stdout.endsWith("\0")) return []
  return diff.stdout.slice(0, -1).split("\0")
}
