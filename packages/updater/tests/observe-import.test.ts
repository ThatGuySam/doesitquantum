import { expect, test } from "bun:test"
import { parseEntryFields } from "../../../scripts/entry-text"
import { applyChange, importObservations, observeTls, parseTlsState, readChange, type CatalogInput, type Change } from "../src/core"
import { readObservations, type TlsObservation } from "../src/core/observations"
import { capStatusChanges, logUrl, seriesStatusChanges } from "../src/core/tls-promotion"
import { emptyTlsState, evaluateTlsHistory, encodeTlsState, workerOwnsHost } from "../src/core/tls-state"
import type { TlsConnect } from "../../cli/src/tls-hello"

const source = "https://observer.example.workers.dev/v1/observations"
const host = "storage.googleapis.com"
const revision = "a".repeat(40)
const positive = readObservations(await Bun.file(new URL("./fixtures/tls/storage.googleapis.com.jsonl", import.meta.url)).text())
const negative = readObservations(await Bun.file(new URL("./fixtures/tls/api.stripe.com.jsonl", import.meta.url)).text())
const config = { targets: [{ host, provider: "google" }, { host: "api.stripe.com", provider: "stripe" },
  { host: "opted.example.com", provider: "other" }], opt_out: ["example.com"] }
const day = (number: number) => `2026-12-${String(number).padStart(2, "0")}`
const now = Date.parse("2026-12-10T12:00:00Z")

// Recorded replies replayed at synthetic dates as Worker rows.
function workerRun(number: number, rows: readonly TlsObservation[] = positive, overrides: Partial<TlsObservation> = {}): TlsObservation[] {
  return rows.map((row) => ({ ...row, host, sni: host, vantage: "cf-worker:ORD", implementation: `ts-raw@${revision}`,
    entries: [], observed_at: day(number) + row.observed_at.slice(10), ...overrides }))
}

// A single-endpoint service entry without structured scopes, derived from a real catalog entry.
const entryText = (await Bun.file(new URL("../../../catalog/cloud/linear-api.md", import.meta.url)).text())
  .replaceAll("api.linear.app", host).replace(/^headline_scope:[\s\S]*?(?=^---)/m, "")
function catalogEntry(text = entryText): CatalogInput {
  const { entry } = parseEntryFields(text)
  return { key: "cloud/linear-api", path: "catalog/cloud/linear-api.md", text, entry }
}

function pagedFetch(pages: unknown[], seen: string[] = []) {
  return async (input: string | URL | Request, init?: RequestInit) => {
    expect(init?.redirect).toBe("error")
    seen.push(String(input))
    const since = Number(new URL(String(input)).searchParams.get("since"))
    const page = pages.find((value) => (value as { since: number }).since === since) as { body: unknown } | undefined
    return page ? Response.json(page.body) : Response.json({ observations: [], cursor: since, more: false })
  }
}

const run = (rows: unknown[], extra: Partial<Parameters<typeof importObservations>[0]> = {}, fetcher = pagedFetch([
  { since: 0, body: { observations: rows.slice(0, 3), cursor: 3, more: rows.length > 3 } },
  { since: 3, body: { observations: rows.slice(3), cursor: rows.length, more: false } },
])) => importObservations({ catalog: [catalogEntry()], config, state: emptyTlsState(), history: new Map(), source,
  date: day(10), ...extra }, { fetch: fetcher, now: () => now })

test("imports paged Worker rows, links entries, and writes state idempotently", async () => {
  const seen: string[] = []
  const rows = [...workerRun(9), ...workerRun(10)]
  const result = await run(rows, {}, pagedFetch([
    { since: 0, body: { observations: rows.slice(0, 3), cursor: 3, more: true } },
    { since: 3, body: { observations: rows.slice(3), cursor: 6, more: false } },
  ], seen))
  expect(seen).toEqual([`${source}?since=0`, `${source}?since=3`])
  const append = result.changes.find((change) => change.op === "append-observations")
  if (append?.op !== "append-observations") throw new Error("missing append")
  expect(append.observations).toHaveLength(6)
  expect(append.observations.every(({ entries }) => entries.join() === "cloud/linear-api")).toBe(true)
  const applied = applyChange(undefined, readChange(JSON.stringify(append)))
  if (applied.state !== "changed") throw new Error("not applied")
  expect(result.state).toMatchObject({ cursor: 6, source, updated: day(10) })
  expect(result.state.hosts[host]).toMatchObject({ preference: "unconfirmed", runner: "worker" })
  const state = result.changes.find((change) => change.op === "write-file")!
  expect(applyChange(undefined, readChange(JSON.stringify(state)))).toMatchObject({ state: "changed" })

  const again = await run(rows, { history: new Map([[host, readObservations(applied.text)]]) })
  expect(again.changes.filter(({ op }) => op === "append-observations")).toEqual([])
  const resumed = await importObservations({ catalog: [catalogEntry()], config, state: result.state,
    history: new Map([[host, readObservations(applied.text)]]), source, date: day(10) },
  { fetch: pagedFetch([], seen), now: () => now })
  expect(seen.at(-1)).toBe(`${source}?since=6`)
  expect(resumed.changes.map(({ op }) => op)).toEqual(["write-file"])
})

test("restarts from zero when the observer origin changes and skips opted-out hosts", async () => {
  const seen: string[] = []
  const optedOut = workerRun(10).map((row) => ({ ...row, host: "opted.example.com", sni: "opted.example.com" }))
  const result = await importObservations({ catalog: [], config, state: { ...emptyTlsState(), source: "https://old.example.dev/v1/observations", cursor: 99 },
    history: new Map(), source, date: day(10) },
  { fetch: pagedFetch([{ since: 0, body: { observations: optedOut, cursor: 3, more: false } }], seen), now: () => now })
  expect(seen).toEqual([`${source}?since=0`])
  expect(result.skipped).toHaveLength(3)
  expect(result.changes.map(({ op }) => op)).toEqual(["write-file"])
})

test("fails closed on malformed or hostile observer input", async () => {
  const good = workerRun(10)
  const hostileRows: [string, unknown][] = [
    ["unreviewed host", { ...good[0], host: "internal.corp.example.net", sni: "internal.corp.example.net" }],
    ["tiki vantage", { ...good[0], vantage: "tiki" }],
    ["unpinned revision", { ...good[0], implementation: "ts-raw@main" }],
    ["claimed entries", { ...good[0], entries: ["cloud/linear-api"] }],
    ["authenticated claim", { ...good[2], outcome: "server-hello:X25519MLKEM768", kind: "completed_authenticated" }],
    ["future", { ...good[0], observed_at: "2026-12-11T00:00:00.000Z" }],
    ["ancient", { ...good[0], observed_at: "2026-09-01T00:00:00.000Z" }],
    ["other port", { ...good[0], port: 8443 }],
    ["private address field", { ...good[0], ip: "not an ip" }],
    ["unknown outcome", { ...good[0], outcome: "<script>" }],
    ["sni mismatch", { ...good[0], sni: "evil.example.com" }],
    ["prototype key", JSON.parse(`{"__proto__":{"host":"${host}"}}`)],
    ["string row", "x"],
  ]
  for (const [name, row] of hostileRows) {
    await expect(run([row]).then(() => name)).rejects.toThrow()
  }
  const pages: [string, unknown][] = [
    ["extra key", { observations: [], cursor: 0, more: false, next: "https://evil" }],
    ["cursor regress", { observations: good, cursor: 0, more: false }],
    ["empty with more", { observations: [], cursor: 0, more: true }],
    ["cursor jump without rows", { observations: [], cursor: 5, more: false }],
    ["oversized page", { observations: Array(201).fill(good[0]), cursor: 201, more: false }],
    ["string cursor", { observations: good, cursor: "3", more: false }],
  ]
  for (const [name, body] of pages) {
    await expect(run([], {}, pagedFetch([{ since: 0, body }])).then(() => name)).rejects.toThrow()
  }
  await expect(run([], {}, async () => new Response("x".repeat(1_000_001)))).rejects.toThrow("size limit")
  await expect(run([], {}, async () => new Response("not json"))).rejects.toThrow()
  await expect(run([], {}, async () => new Response("", { status: 500 }))).rejects.toThrow("HTTP 500")
  for (const bad of ["http://observer.example/v1/observations", "https://observer.example/v1/observations?since=1",
    "https://user@observer.example/v1/observations", "https://10.0.0.1:8080/v1/observations"]) {
    await expect(run([], { source: bad })).rejects.toThrow("HTTPS observer origin")
  }
})

test("seven Worker days confirm, flag once, and never change a status from early-flight rows", async () => {
  const history = [1, 2, 3, 5, 7, 8].flatMap((number) => workerRun(number))
  const result = await run(workerRun(10), { history: new Map([[host, history]]) })
  expect(result.state.hosts[host]).toMatchObject({ preference: "hybrid-confirmed", cadence: "weekly", confirmed_since: day(1) })
  const flags = result.changes.filter((change) => change.op === "flag")
  expect(flags).toHaveLength(1)
  expect(flags[0]).toMatchObject({ key: "cloud/linear-api", flag: { kind: "upgrade-candidate", observed: `hybrid-confirmed:${day(1)}` } })
  expect(result.changes.some((change) => change.op === "set")).toBe(false)
  const later = await run(workerRun(11).map((row) => ({ ...row, observed_at: row.observed_at.replace(day(11), day(10)).replace("T03", "T09") })),
    { history: new Map([[host, [...history, ...workerRun(10)]]]) })
  expect(later.changes.filter((change) => change.op === "flag")).toEqual([])
})

test("a classical day after confirmation flags, and a second withdraws confirmation without a status change", async () => {
  const pqEntry = catalogEntry(entryText.replace(/key_exchange:\n  status: needs-info/, "key_exchange:\n  status: pq-default"))
  const confirmed = [1, 2, 3, 5, 7, 8, 10].flatMap((number) => workerRun(number))
  const first = await importObservations({ catalog: [pqEntry], config, state: emptyTlsState(),
    history: new Map([[host, confirmed]]), source, date: day(17) },
  { fetch: pagedFetch([{ since: 0, body: { observations: workerRun(17, negative), cursor: 3, more: false } }]), now: () => Date.parse(`${day(17)}T12:00:00Z`) })
  expect(first.changes.filter((change) => change.op === "flag")).toMatchObject([
    { flag: { kind: "handshake-contradicts", severity: "revoke-candidate", observed: `classical-after-confirmation:${day(17)}` } }])
  expect(first.state.hosts[host]).toMatchObject({ cadence: "weekly", classical_since: day(17) })
  const second = await importObservations({ catalog: [pqEntry], config, state: first.state,
    history: new Map([[host, [...confirmed, ...workerRun(17, negative)]]]), source, date: day(24) },
  { fetch: pagedFetch([{ since: 3, body: { observations: workerRun(24, negative), cursor: 6, more: false } }]), now: () => Date.parse(`${day(24)}T12:00:00Z`) })
  expect(second.state.hosts[host]).toMatchObject({ cadence: "daily", preference: "needs-info", cadence_restored: day(24) })
  expect(second.changes.filter((change) => change.op === "flag")).toMatchObject([
    { flag: { kind: "handshake-contradicts", observed: `confirmation-withdrawn:${day(24)}` } }])
  expect(second.changes.some((change) => change.op === "set")).toBe(false)
})

// Completed, authenticated rows have no producer yet. These tests pin the gate for when one exists.
const authenticated = (rows: TlsObservation[]) => rows.map((row) => ({ ...row, kind: "completed_authenticated" as const,
  outcome: row.outcome.replace(/^hrr:/, "server-hello:") }))

test("only a completed, authenticated series can propose a scoped key-exchange status change", () => {
  const early = [1, 2, 3, 5, 7, 8, 10].flatMap((number) => workerRun(number))
  const item = catalogEntry()
  const series = (history: TlsObservation[], entries = [item]) => ({ host, history, entries, date: day(10),
    before: undefined, after: evaluateTlsHistory(history, day(10)) })
  expect(evaluateTlsHistory(early, day(10))?.preference).toBe("hybrid-confirmed")
  expect(seriesStatusChanges(series(early))).toEqual([])
  expect(seriesStatusChanges(series([...early, ...authenticated(early.slice(0, 9))]))).toEqual([])

  const [change] = seriesStatusChanges(series(authenticated(early)))
  expect(change).toMatchObject({ op: "set", method: "observe:tls-series",
    changelog: { type: "status", capability: "key_exchange", from: "needs-info", to: "pq-default" } })
  if (change?.op !== "set") throw new Error("missing proposal")
  expect(Object.keys(change.fields).sort()).toEqual(["key_exchange", "status_changed"])
  const applied = applyChange(item.text, readChange(JSON.stringify(change)))
  if (applied.state !== "changed" || !applied.entry) throw new Error("not applied")
  expect(applied.entry.key_exchange.status).toBe("pq-default")
  expect(applied.entry.signatures).toEqual(item.entry.signatures)

  const unverified = catalogEntry(entryText.replace("confidence: observed", "confidence: unverified"))
  expect(seriesStatusChanges(series(authenticated(early), [unverified]))).toEqual([])
  const product = catalogEntry(entryText.replace("kind: cloud-service", "kind: software"))
  expect(seriesStatusChanges(series(authenticated(early), [product]))).toEqual([])
  const twoHosts = catalogEntry(entryText.replace(`    host: ${host}\n    port: 443`, `    host: ${host}\n    port: 443\n  - kind: tls\n    host: other.example.com\n    port: 443`))
  expect(seriesStatusChanges(series(authenticated(early), [twoHosts]))).toEqual([])
  const signaturesChange = { ...change, fields: { ...change.fields, signatures: { ...item.entry.signatures, status: "pq-default" } } }
  expect(() => applyChange(item.text, readChange(JSON.stringify(signaturesChange)))).toThrow("not editable")
  const product2 = { ...change, changelog: { ...change.changelog!, from: "pq-opt-in", to: "pq-default" } }
  expect(() => applyChange(item.text, readChange(JSON.stringify(product2)))).toThrow()
})

test("an authenticated series revokes only a status it set, and the cap turns extra changes into flags", () => {
  const early = [1, 2, 3, 5, 7, 8, 10].flatMap((number) => workerRun(number))
  const raised = applyChange(catalogEntry().text, readChange(JSON.stringify(seriesStatusChanges({ host, date: day(10),
    history: authenticated(early), entries: [catalogEntry()], before: undefined, after: undefined })[0])))
  if (raised.state !== "changed") throw new Error("not raised")
  const raisedItem = catalogEntry(raised.text)
  const flapped = [...authenticated(early), ...authenticated(workerRun(17, negative)), ...authenticated(workerRun(24, negative))]
  const [revoke] = seriesStatusChanges({ host, date: day(24), history: flapped, entries: [raisedItem], before: undefined, after: undefined })
  expect(revoke).toMatchObject({ changelog: { from: "pq-default", to: "needs-info" } })
  expect(applyChange(raisedItem.text, readChange(JSON.stringify(revoke)))).toMatchObject({ state: "changed" })
  const quoted = catalogEntry(raisedItem.text.replaceAll(logUrl(host), "https://example.com/vendor-statement"))
  expect(seriesStatusChanges({ host, date: day(24), history: flapped, entries: [quoted], before: undefined, after: undefined })).toEqual([])

  const proposals = Array.from({ length: 7 }, (_, index) => ({ ...revoke!, key: `cloud/item-${index}` })) as Change[]
  const capped = capStatusChanges(proposals)
  expect(capped.filter(({ op }) => op === "set")).toHaveLength(5)
  expect(capped.filter(({ op }) => op === "flag")).toMatchObject([{ key: "cloud/item-5" }, { key: "cloud/item-6" }])
})

test("published state parses strictly and routes Worker-blocked hosts to the native runner", () => {
  const state = { ...emptyTlsState(), hosts: { [host]: { cadence: "daily", runner: "local-runner", last_checked: day(10),
    preference: "unconfirmed", confirmed_since: null, classical_since: null, cadence_restored: null, vantages: [] } } } as const
  const parsed = parseTlsState(encodeTlsState(state))
  expect(workerOwnsHost(parsed, host)).toBe(false)
  expect(workerOwnsHost(parsed, "api.stripe.com")).toBe(true)
  for (const bad of ["[]", `{"version":2}`, encodeTlsState({ ...state, cursor: -1 }),
    encodeTlsState({ ...state, source: "http://x/v1/observations" }),
    JSON.stringify({ ...state, hosts: { [host]: { ...state.hosts[host], runner: "anywhere" } } }),
    JSON.stringify({ ...state, extra: true })]) expect(() => parseTlsState(bad)).toThrow()
})

test("the Worker hooks record each host, narrow the slot and classify blocked connections", async () => {
  const recorded: TlsObservation[][] = []
  const failing: TlsConnect = async () => { throw new Error("proxy request failed, cannot connect to the specified address") }
  const result = await observeTls({ catalog: [], config: { targets: config.targets.slice(0, 2), opt_out: [] }, previous: [],
    initial: true, implementation: `ts-raw@${revision}`, vantage: "cf-worker:ORD" }, {
    connect: failing, now: () => now, wait: async () => {}, claimHost: async () => true,
    eligibleHost: (target) => target === host,
    recordHost: async (rows) => { recorded.push(rows) },
    classifyFailure: (detail) => /cannot connect to the specified address/.test(detail) ? "worker-blocked" : undefined,
  })
  expect(recorded).toHaveLength(1)
  expect(recorded[0]!.map(({ host: name, failure_code, failure_stage }) => [name, failure_code, failure_stage]))
    .toEqual(Array(3).fill([host, "worker-blocked", "connect"]))
  expect(result.changes.filter(({ op }) => op === "append-observations")).toHaveLength(1)
  const dns = await observeTls({ catalog: [], config: { targets: [{ host, provider: "google" }], opt_out: [] }, previous: [],
    initial: true, implementation: `ts-raw@${revision}`, vantage: "cf-worker:ORD" }, {
    connect: async () => { throw new Error("Worker public DNS resolution failed") }, now: () => now, wait: async () => {},
    claimHost: async () => true, classifyFailure: () => "dns-failed" })
  const append = dns.changes.find((change) => change.op === "append-observations")
  expect(append?.op === "append-observations" && append.observations.every(({ failure_stage }) => failure_stage === "resolve")).toBe(true)
})
