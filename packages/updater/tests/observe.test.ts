import { expect, test } from "bun:test"
import { applyChange, encodeChanges, observeTargets, observeTls, readChange, workerTlsConnect, type CatalogInput } from "../src/core"
import { newObservations, readObservations } from "../src/core/observations"
import { exchangeHello, readTlsFlight, type TlsConnect } from "../../cli/src/tls-hello"
import rules from "../src/core/evidence-rules.json"
import type { Entry } from "../../../scripts/schema"

const retryRandom = "cf21ad74e59a6111be1d8c021e65b891c2a211167abb8c5e079e09e2c8a8339c"
const bytes = (hex: string) => Uint8Array.from(hex.match(/../g) ?? [], (byte) => Number.parseInt(byte, 16))
const hrr = (group: string) => bytes(`1603030038020000340303${retryRandom}00130100000c002b0002030400330002${group}`)
const mixed = hrr("001d")
const classical = hrr("0017")
const alert = bytes("15030300020228")
const timestamp = Date.parse("2026-12-10T01:00:00Z")
const host = "api.stripe.com"
const config = {
  targets: [{ host, provider: "stripe" }, { host: "checkout.stripe.com", provider: "stripe" },
    { host: "registry.npmjs.org", provider: "registry" }, { host: "example.com", provider: "other" },
    { host: "nested.example.com", provider: "other" }],
  opt_out: ["example.com"],
}
const entry: CatalogInput = { key: "cloud/stripe", path: "catalog/cloud/stripe.md", text: "", entry: {
  check: [{ kind: "tls", host, port: 443 }], key_exchange: { status: "pq-default" },
} as Entry }

test("parses early server flights, including a handshake split across records", () => {
  expect(readTlsFlight(hrr("11ec"))).toEqual({ kind: "hrr", group: 0x11ec, version: "1.3" })
  expect(readTlsFlight(alert)).toEqual({ kind: "alert", alert: "handshake_failure" })
  const selected = hrr("11ec").subarray(5)
  const fragmented = Uint8Array.of(0x16, 3, 3, 0, 3, ...selected.subarray(0, 3),
    0x16, 3, 3, 0, selected.length - 3, ...selected.subarray(3))
  expect(readTlsFlight(fragmented)).toEqual({ kind: "hrr", group: 0x11ec, version: "1.3" })
})

function fixtures() {
  let now = timestamp
  let profile = 0
  const responses = [alert, classical, mixed]
  const sent: { at: number; host: string; bytes: Uint8Array }[] = []
  const connect: TlsConnect = async (target) => {
    const answer = responses[profile++ % responses.length]!
    return { remoteAddress: "198.51.100.5", close: () => {}, readable: new ReadableStream({
      start(controller) {
        controller.enqueue(answer.subarray(0, 5))
        controller.enqueue(answer.subarray(5))
        controller.close()
      },
    }), writable: new WritableStream({
      write(value) {
        sent.push({ at: now, host: target, bytes: value })
      },
    }) }
  }
  const claims = new Set<string>()
  return { sent, deps: { connect, now: () => now, wait: async (ms: number) => { now += ms },
    claimHost: async (target: string, date: string) => {
      const key = `${date}/${target}`
      if (claims.has(key)) return false
      claims.add(key)
      return true
    } } }
}

test("paces three profiles, spreads providers, honors opt-outs and emits only observations and flags", async () => {
  const targets = observeTargets([entry], config)
  expect(targets.filter(({ provider }) => provider === "stripe").map(({ hour }) => hour).sort()).toHaveLength(2)
  expect(new Set(targets.filter(({ provider }) => provider === "stripe").map(({ hour }) => hour)).size).toBe(2)
  expect(targets.map(({ host }) => host)).not.toContain("nested.example.com")
  const recorded = fixtures()
  const input = { catalog: [entry], config, previous: [], initial: true, implementation: "ts-raw@test", vantage: "test" }
  const result = await observeTls(input, recorded.deps)
  const hellos = recorded.sent.filter(({ bytes }) => bytes[0] === 0x16)
  expect(hellos).toHaveLength(9)
  expect(hellos.slice(0, 6).map(({ host }) => host)).toEqual([
    host, host, host, "registry.npmjs.org", "registry.npmjs.org", "registry.npmjs.org",
  ])
  expect(hellos.slice(0, 4).map(({ at }) => at - timestamp)).toEqual([0, 2000, 4000, 5000])
  expect(hellos[6]!.at - hellos[2]!.at).toBeGreaterThanOrEqual(60_000)
  expect(recorded.sent.filter(({ bytes }) => bytes[0] === 0x15)).toHaveLength(6)
  expect(result.changes.find(({ op }) => op === "flag")).toMatchObject({ flag: { kind: "handshake-contradicts" } })
  expect(result.changes.every(({ op }) => op === "append-observations" || op === "flag")).toBe(true)
  expect((await observeTls(input, recorded.deps)).changes).toEqual([])
  expect(encodeChanges((await observeTls(input, fixtures().deps)).changes)).toBe(encodeChanges(result.changes))

  const change = result.changes.find((item) => item.op === "append-observations" && item.path.includes(host))
  if (!change) throw new Error("Missing TLS observations")
  const parsed = readChange(JSON.stringify(change))
  const applied = applyChange(undefined, parsed)
  if (applied.state !== "changed") throw new Error("Missing observation log")
  const rows = readObservations(applied.text, host)
  expect(rows.map(({ outcome }) => outcome)).toEqual(["alert:handshake_failure", "hrr:P-256", "hrr:X25519"])
  expect(applyChange(applied.text, parsed)).toEqual({ state: "unchanged" })
  expect(() => applyChange(undefined, { ...change, path: "observations/tls/example.com.jsonl" })).toThrow()
  const later = (days: number) => rows.map((row) => ({
    ...row, observed_at: new Date(Date.parse(row.observed_at) + days * 86_400_000).toISOString(),
  }))
  expect(newObservations(rows, later(1))).toHaveLength(3)
  expect(newObservations([...rows, ...later(30)], later(1))).toHaveLength(3)
  expect(newObservations(rows, later(30))).toHaveLength(3)
  expect(rules.handshake.may_revoke).toBe(false)
  expect(rules.handshake.may_support_green).toBe(false)
  if (rules.handshake.may_revoke) expect(rules.handshake.min_vantages).toBeGreaterThanOrEqual(2)
})

test("rejects a provider schedule that cannot have distinct UTC hours", () => {
  const targets = Array.from({ length: 25 }, (_, i) => ({ host: `host-${i}.example.com`, provider: "sample" }))
  expect(observeTargets([], { targets: targets.slice(0, 24), opt_out: [] }).map(({ hour }) => hour))
    .toHaveLength(24)
  expect(() => observeTargets([], { targets, opt_out: [] })).toThrow("More than 24 TLS targets for provider sample")
})

test("skips a confirmed endpoint before the next weekly check", async () => {
  const fixture = new URL("./fixtures/tls/storage.googleapis.com.jsonl", import.meta.url)
  const previous = readObservations(await Bun.file(fixture).text()).flatMap((row) =>
    [1, 2, 3, 4, 5, 6, 7].map((day) => ({ ...row, host, sni: host, vantage: "cf-worker:ORD",
      observed_at: `2026-12-0${day}${row.observed_at.slice(10)}` })))
  const recorded = fixtures()
  const result = await observeTls({ catalog: [entry], config: { targets: [{ host, provider: "stripe" }], opt_out: [] },
    previous, initial: true, implementation: "ts-raw@test", vantage: "tiki" }, recorded.deps)
  expect(result.skipped).toEqual([{ key: host, reason: "weekly TLS observation is not due" }])
  expect(recorded.sent).toHaveLength(0)
})

test("runs the Stripe preference fixture through the Worker socket contract", async () => {
  const seen: number[] = []
  let closed = false
  const connect = workerTlsConnect((address, options) => {
    expect(address).toEqual({ hostname: "8.8.8.8", port: 443 })
    expect(options.secureTransport).toBe("off")
    return {
      readable: new ReadableStream({
        start(controller) { controller.enqueue(mixed); controller.close() },
      }),
      writable: new WritableStream({ write(chunk) { seen.push(chunk[0]!) } }),
      opened: Promise.resolve({ remoteAddress: "8.8.8.8" }),
      closed: Promise.resolve(),
      close: async () => { closed = true },
    }
  }, async () => "8.8.8.8", new Set([host]))
  expect(await exchangeHello(connect, host, 443, "preference")).toEqual({
    answer: { kind: "hrr", group: 0x001d, version: "1.3" }, sent: true, remoteAddress: "8.8.8.8",
  })
  expect(seen).toEqual([0x16, 0x15])
  expect(closed).toBe(true)
})

test("aborts a pending Worker socket and never writes a ClientHello", async () => {
  let closed = false
  const connect = workerTlsConnect(() => ({
    opened: new Promise(() => {}),
    closed: Promise.resolve(),
    readable: new ReadableStream(),
    writable: new WritableStream({ write() { throw new Error("unexpected write") } }),
    close: async () => { closed = true },
  }), async () => "8.8.8.8", new Set([host]))
  const result = await exchangeHello(connect, host, 443, "preference", 25)
  expect(result).toMatchObject({ answer: { kind: "timeout" }, sent: false })
  expect(closed).toBe(true)
})
