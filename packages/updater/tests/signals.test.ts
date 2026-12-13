import { expect, test } from "bun:test"
import type { Entry } from "../../../scripts/schema"
import { parseSignals, updateSignals } from "../src/core"
import type { CatalogInput } from "../src/core/types"
import { scalarSignal } from "../src/core/signal-extract"
import { revocation } from "../src/core/revoke"

const DAY = 86_400_000
const FIXTURE = Date.parse("2026-12-09T00:00:00Z")
const base = "https://example.test/"
const catalog = ["cloud/aws-alb", "cloud/fly", "crypto/aptos", "crypto/sui", "standard/fn-dsa"].map((key): CatalogInput => ({
  key, path: `catalog/${key}.md`, text: "",
  entry: { last_verified: "2026-12-01",
    key_exchange: { status: key === "cloud/aws-alb" ? "pq-default" : "unknown", sources: [] },
    signatures: { status: "unknown", sources: [] } } as unknown as Entry,
}))
const registry = parseSignals(JSON.stringify([
  { id: "aptos", kind: "json", extract: { type: "jsonpath", expr: "data.features|bit|107" }, entries: ["crypto/aptos"] },
  { id: "aws", kind: "html", extract: { type: "table-row", expr: "2" },
    entries: [{ key: "cloud/aws-alb", row: "Application Load Balancer" }],
    status_map: { "Opt in": { status: "pq-opt-in", requires: ["setting"] } } },
  { id: "feed", kind: "feed", extract: { type: "feed-keywords", expr: "" }, entries: ["cloud/fly"] },
  { id: "nist", kind: "status-code", extract: { type: "status", expr: "" }, entries: ["standard/fn-dsa"] },
  { id: "sui", kind: "graphql", method: "POST", body: { query: "{ protocolConfigs { featureFlags { key value } } }" },
    extract: { type: "jsonpath", expr: "data.protocolConfigs.featureFlags|flag|mldsa65_auth" }, entries: ["crypto/sui"] },
].map((signal) => ({ ...signal, url: base + signal.id, authority: "first-party", cadence_days: 1,
  capability: signal.id === "aws" || signal.id === "feed" ? "key_exchange" : "signatures" }))))
const row = "<tr><td>Application <strong>Load Balancer</strong></td><td>Hybrid PQ</td><td>Opt&#45;in: select a policy</td></tr>"
const rss = `<rss><channel>
  <item><title>Hybrid key exchange for Fly</title><link>https://example.test/news/pq</link>
    <pubDate>Wed, 02 Dec 2026 00:00:00 GMT</pubDate><description><![CDATA[Deploying <code>ML-KEM</code>.]]></description></item>
  <item><title>Old ML-KEM</title><link>https://example.test/news/old</link><pubDate>Tue, 01 Dec 2026 00:00:00 GMT</pubDate></item>
  <item><title>Classical release</title><link>https://example.test/news/normal</link><pubDate>Wed, 02 Dec 2026 00:00:00 GMT</pubDate></item>
</channel></rss>`

test("compares recorded AWS table, protocol flags, NIST status and dated feed; revocation needs two unique receipts", async () => {
  let now = FIXTURE
  let updated = false
  let awsRow = row
  const calls: string[] = []
  const deps = {
    now: () => now,
    wait: async (ms: number) => { now += ms },
    fetch: async (input: string | URL | Request, init?: RequestInit) => {
      const path = new URL(String(input)).pathname
      calls.push(path)
      if (path === "/sui") {
        expect(init?.method).toBe("POST")
        expect(JSON.parse(String(init?.body)).query).toContain("protocolConfigs")
        return Response.json({ data: { protocolConfigs: { featureFlags: [{ key: "mldsa65_auth", value: updated }] } } })
      }
      if (path === "/aptos") return Response.json({ data: { features: "0x" + "00".repeat(13) + (updated ? "08" : "00") } })
      if (path === "/nist") return new Response(null, { status: updated ? 200 : 404 })
      if (path === "/aws") return new Response(`<script type="application/json">{"copy":"<table>${row}</table>"}</script><table>${awsRow}</table>`)
      if (path === "/feed") return new Response(rss)
      throw new Error(path)
    },
  }
  const first = await updateSignals({ state: {}, registry, catalog }, deps)
  expect(first.errors).toEqual([])
  expect(first.changes.map((change) => [change.key, change.op])).toEqual([["cloud/aws-alb", "flag"], ["cloud/fly", "flag"]])
  expect(first.state.nist?.entries["standard/fn-dsa"]?.value).toBe("404")
  expect(first.state.aptos?.entries["crypto/aptos"]?.value).toBe("false")
  const early = await updateSignals({ state: first.state, registry, catalog }, deps)
  expect(early.changes).toHaveLength(0)
  expect(calls).toHaveLength(5)
  now = FIXTURE + DAY + 3000
  updated = true
  const second = await updateSignals({ state: first.state, registry, catalog }, deps)
  expect(second.errors).toEqual([])
  const revoke = second.changes.find((change) => change.op === "revoke")
  expect(revoke?.flag.observed).toBe("Opt in")
  expect(revoke?.evidence.map(({ matches, http_status }) => [matches, http_status])).toEqual([[1, 200], [1, 200]])
  expect(revoke && revocation(revoke, catalog[0]!.entry, "2026-12-10", registry)?.changelog).toMatchObject({
    from: "pq-default", to: "pq-opt-in",
  })
  expect(second.changes.filter((change) => change.op === "flag" && change.flag?.kind === "upgrade-candidate")
    .map((change) => change.key)).toEqual(["crypto/aptos", "standard/fn-dsa", "crypto/sui"])
  awsRow = row + row
  now += DAY
  const duplicate = await updateSignals({ state: second.state, registry, catalog, id: "aws" }, deps)
  expect(duplicate.changes).toEqual([])
  expect(duplicate.state.aws?.entries).toEqual({})
})

test("rejects duplicate signals and disallows status maps on third-party sources", () => {
  expect(() => parseSignals(JSON.stringify([registry[0], registry[0]]))).toThrow("uniquely sorted")
  expect(() => parseSignals(JSON.stringify([{ ...registry[1], authority: "third-party" }]))).toThrow("valid")
})

test("scans declared setup even when no vendor source is due", async () => {
  const item = catalog[0]!
  const entry: Entry = { ...item.entry, key_exchange: { ...item.entry.key_exchange, requires: ["flag"] } }
  const result = await updateSignals({ state: {}, registry: [], catalog: [{ ...item, entry }] }, {
    now: () => FIXTURE,
    fetch: async () => { throw new Error("No network request is required") },
  })
  expect(result.changes).toHaveLength(1)
  const change = result.changes[0]
  expect(change).toMatchObject({ op: "revoke", rule: "requires-declared", capability: "key_exchange" })
  expect(change?.op === "revoke" && revocation(change, entry, "2026-12-09", [])?.changelog)
    .toMatchObject({ from: "pq-default", to: "pq-opt-in" })
})

test("reads prefixed ChromeStatus data and skips undated or unreleased headings", async () => {
  const signals = parseSignals(await Bun.file(new URL("../../../signals.json", import.meta.url)).text())
  const find = (id: string) => signals.find((signal) => signal.id === id)!
  const chrome = find("chromestatus-5174590524489728")
  const body = ")]}'\n" + JSON.stringify({ stages: [1] })
  expect(scalarSignal(body, 200, chrome)).toBe("[1]")
  expect(() => scalarSignal(body, 200, { ...chrome, url: base })).toThrow()
  const news = "Noteworthy changes in version 3 (unreleased)\nNoteworthy changes in version 2 (2026-10-10)"
  expect(scalarSignal(news, 200, find("gnupg-release-notes"))).toContain("version 2")
  const html = "<h3><span></span> Tomcat 11.0.30</h3><h3><span>2026-11-13</span> Tomcat 11.0.29</h3>"
  expect(scalarSignal(html, 200, find("tomcat-release-notes"))).toContain("11.0.29")
})

test("flags a new GnuTLS release for review and ignores unreleased notes", async () => {
  const signals = parseSignals(await Bun.file(new URL("../../../signals.json", import.meta.url)).text())
  const gnutls = signals.find((signal) => signal.id === "gnutls-release-notes")!
  const head = "GnuTLS NEWS -- History of user-visible changes.                -*- outline -*-\n\n"
  const pending = "* Version 3.8.15 (unreleased)\n\n"
  const mldsa = "** libgnutls: Add gnutls_pubkey_{import,export}_mldsa_raw()\n\n"
  const released = "* Version 3.8.14 (released 2026-11-18)\n\n" + mldsa + "* Version 3.8.13 (released 2026-04-29)\n"
  expect(scalarSignal(head + pending + released, 200, gnutls)).toBe("version 3.8.14 (released 2026-11-18)")
  expect(() => scalarSignal(head + pending + mldsa, 200, gnutls)).toThrow("one regex capture")

  const entry = { last_verified: "2026-12-13", key_exchange: { status: "pq-opt-in", sources: [] },
    signatures: { status: "pq-opt-in", sources: [] } } as unknown as Entry
  const tool: CatalogInput = { key: "tool/gnutls", path: "catalog/tool/gnutls.md", text: "", entry }
  let now = FIXTURE
  let body = head + pending + released
  const deps = { now: () => now, wait: async (ms: number) => { now += ms }, fetch: async () => new Response(body) }
  const first = await updateSignals({ state: {}, registry: [gnutls], catalog: [tool] }, deps)
  now += DAY
  body = head + pending + mldsa + released
  const unreleased = await updateSignals({ state: first.state, registry: [gnutls], catalog: [tool] }, deps)
  now += DAY
  body = head + "* Version 3.8.15 (released 2026-12-15)\n\n" + mldsa + released
  const release = await updateSignals({ state: unreleased.state, registry: [gnutls], catalog: [tool] }, deps)
  expect([first, unreleased, release].flatMap(({ errors }) => errors)).toEqual([])
  expect([first.changes, unreleased.changes]).toEqual([[], []])
  expect(release.changes).toHaveLength(1)
  expect(release.changes[0]).toMatchObject({ op: "flag", key: "tool/gnutls", capability: "signatures",
    method: "signals:gnutls-release-notes",
    flag: { kind: "upgrade-candidate", severity: "info", entry_status: "pq-opt-in",
      observed: "version 3.8.15 (released 2026-12-15)" } })
})
