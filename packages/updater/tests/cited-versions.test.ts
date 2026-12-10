import { expect, test } from "bun:test"
import { entryFile, entryKey, parseEntryFields } from "../../../scripts/entry-text"
import { updateVersions, versionTarget } from "../src/core/commands/versions"
import { encodeChanges, type CatalogInput } from "../src/core/types"
import fixtures from "./fixtures/cited-versions.json"
import qa from "./fixtures/qa-releases.json"

const date = "2026-12-09"
const base = parseEntryFields(await Bun.file(new URL("./fixtures/catalog/npm/axios.md", import.meta.url)).text()).entry

function item(id: string, ecosystem: string, version: string, url: string): CatalogInput {
  const entry = { ...base, id, name: id, ecosystem, registry: undefined, latest_known_version: version,
    latest_known_version_checked: date, latest_known_version_source: url }
  return { entry, path: entryFile(entry), key: entryKey(entry), text: "" }
}

test("reads GitHub Atom release tags and orders custom version separators", async () => {
  const fixture = fixtures.atom
  const target = item("curl", "tool", "curl-8_23_0", "https://api.github.com/repos/curl/curl/releases/latest")
  const run = { date, catalog: [target] }
  const deps = {
    githubToken: "test-github-token",
    now: () => Date.parse(fixture.retrieved_at),
    fetch: async (url: URL | Request | string, init?: RequestInit) => {
      expect(String(url)).toBe(fixture.url)
      expect(new Headers(init?.headers).has("Authorization")).toBe(false)
      return new Response(fixture.body)
    },
  }
  const result = await updateVersions(run, deps)
  expect(result.errors).toEqual([])
  expect(result.changes).toMatchObject([{
    method: "github-releases-atom", fields: { latest_known_version: "curl-8_24_0" },
    changelog: { type: "corrected", summary: "Record curl-8_24_0." },
  }])
  expect(encodeChanges((await updateVersions(run, deps)).changes)).toBe(encodeChanges(result.changes))
  const rollback = await updateVersions({ ...run, catalog: [item("curl", "tool", "curl-8_25_0", fixture.url)] }, deps)
  expect(rollback.skipped[0]?.reason).toBe("downgrade")
})

test("uses GitHub releases API after an Atom error only with an explicit token", async () => {
  const fixture = fixtures.github
  const atom = "https://github.com/erlang/otp/releases.atom"
  const run = { date, catalog: [item("erlang-otp", "runtime", "OTP-29.1.3", fixture.url)] }
  const calls: string[] = []
  const deps = {
    now: () => Date.parse(fixture.retrieved_at),
    fetch: async (url: URL | Request | string, init?: RequestInit) => {
      const request = String(url)
      calls.push(request)
      const headers = new Headers(init?.headers)
      if (request === atom) {
        expect(headers.has("Authorization")).toBe(false)
        return new Response(null, { status: 404 })
      }
      expect(request).toBe(fixture.url)
      expect(headers.get("Authorization")).toBe("Bearer test-github-token")
      return Response.json(fixture.body)
    },
  }
  const anonymous = await updateVersions(run, deps)
  expect(calls).toEqual([atom])
  expect(anonymous.errors[0]?.status).toBe(404)
  calls.length = 0
  const authenticated = await updateVersions(run, { ...deps, githubToken: "test-github-token" })
  expect(calls).toEqual([atom, fixture.url])
  expect(authenticated.errors[0]?.status).toBe(404)
  expect(authenticated.changes).toMatchObject([{
    method: "github-releases-api", fields: { latest_known_version: "OTP-29.2", latest_known_version_source: fixture.url },
  }])
})

test("reads Brave stable releases even when Nightly and Beta tags have higher version numbers", async () => {
  const { url, body, retrieved_at } = qa.brave
  const result = await updateVersions({ date, catalog: [item("brave", "tool", "v1.100.62", url)] }, {
    now: () => Date.parse(retrieved_at),
    fetch: async () => new Response(body),
  })
  expect(result.errors).toEqual([])
  expect(result.changes).toMatchObject([{ fields: { latest_known_version: "v1.101.64" } }])
})

test.each([
  ["homebrew", "tool", "8.23.0"], ["cask", "tool", "159.0.8154.59"], ["chrome", "tool", "160.0.8195.19"],
  ["go", "runtime", "1.27.5"], ["node", "server", "v26.15.0"], ["eol-legacy", "runtime", "26.15.0"],
  ["eol-v1", "runtime", "26.15.0"], ["eol-cycle", "runtime", "22.24.0"],
] as const)("reads %s machine metadata", async (key, ecosystem, version) => {
  const fixture = fixtures[key]
  const citation = key === "homebrew" ? "https://formulae.brew.sh/formula/curl" : fixture.url
  const result = await updateVersions({ date, catalog: [item(key, ecosystem, "0.0.0", citation)] }, {
    now: () => Date.parse(fixture.retrieved_at),
    fetch: async (url) => {
      expect(String(url)).toBe(fixture.url)
      return Response.json(fixture.body)
    },
  })
  expect(result.errors).toEqual([])
  expect(result.changes).toMatchObject([{ fields: { latest_known_version: version }, evidence: [{ url: fixture.url }] }])
})

test("leaves ambiguous releases, unsupported source paths, and uncited entries for review", async () => {
  const catalog = [
    item("bitwarden", "tool", "2026.11.0", "https://github.com/bitwarden/clients/releases"),
    item("chrome", "tool", "1.0", "https://googlechromelabs.github.io/chrome-for-testing/"),
    item("other", "runtime", "1.0", "https://example.org/releases"),
    item("openssl", "tool", "1.0", ""),
  ]
  expect(catalog.map(({ entry }) => versionTarget(entry))).toEqual([null, null, null, null])
  const result = await updateVersions({ date, catalog }, {
    fetch: async () => { throw new Error("Unexpected request") },
  })
  expect(result.changes).toEqual([])
  expect(result.errors).toEqual([])
})
