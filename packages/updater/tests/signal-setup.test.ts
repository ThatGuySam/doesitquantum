import { expect, test } from "bun:test"
import { entryFile, entryKey, parseEntryFields } from "../../../scripts/entry-text"
import type { SetupRequirement } from "../../../scripts/schema"
import { updateSignals } from "../src/core/commands/signals"
import { revocation } from "../src/core/revoke"
import { parseSignals, type Signal } from "../src/core/signal-registry"
import type { RevokeChange } from "../src/core/types"

const base = parseEntryFields(await Bun.file(new URL("./fixtures/catalog/npm/axios.md", import.meta.url)).text()).entry
const key = entryKey(base)
const path = entryFile(base)
const url = "https://example.test/status"
const date = "2026-12-29"

function item(capability: Signal["capability"], requires?: unknown) {
  const entry = { ...base, [capability]: { ...base[capability], status: "pq-default", requires: requires as SetupRequirement[] } }
  return { key, path, entry, text: "" }
}

function table(capability: Signal["capability"], requires: unknown, status = "pq-opt-in") {
  return { id: "vendor", kind: "html", url, capability, cadence_days: 1, authority: "first-party",
    entries: [{ key, row: "Adapter" }], extract: { type: "table-row", expr: "1" },
    status_map: { "Opt in": { status, requires } } }
}

function change(capability: Signal["capability"]): RevokeChange {
  return { key, path, capability, op: "revoke", rule: "first-party-table", method: "signals:vendor",
    flag: { signal: "vendor", kind: "vendor-table-contradicts", entry_status: "pq-default",
      observed: "Opt in", summary: "Fixture reports opt in.", severity: "revoke-candidate" },
    evidence: ["2026-12-28", date].map((day) => ({
      url, retrieved_at: day + "T00:00:00Z", value: "Opt in", matches: 1, http_status: 200, sha256: "a".repeat(64),
    })) }
}

const offline = { now: () => Date.parse(date), fetch: async () => { throw new Error("No request expected") } }

test("a signature setup table requires two consistent readings and retains the signing key label", async () => {
  const requires = ["signing-key", "setting"]
  const registry = parseSignals(JSON.stringify([table("signatures", requires)]))
  const catalog = [item("signatures")]
  let now = Date.parse("2026-12-28")
  const deps = { now: () => now, fetch: async () => new Response("<table><tr><td>Adapter</td><td>Opt in</td></tr></table>") }
  const first = await updateSignals({ registry, catalog, state: {} }, deps)
  expect(first.changes).toMatchObject([{ op: "flag", capability: "signatures" }])
  now = Date.parse(date)
  const second = await updateSignals({ registry, catalog, state: first.state }, deps)
  const proposal = second.changes[0]
  if (proposal?.op !== "revoke") throw new Error("Expected a table decision")
  const decision = revocation(proposal, catalog[0]!.entry, date, registry)
  expect(decision?.fields.signatures).toMatchObject({ status: "pq-opt-in", requires })
  expect(decision?.fields.key_exchange).toBeUndefined()
})

test("declared signature setup accepts a signing key and needs no vendor request", async () => {
  const target = item("signatures", ["signing-key"])
  const { changes } = await updateSignals({ registry: [], catalog: [target], state: {} }, offline)
  const proposal = changes[0]
  if (proposal?.op !== "revoke") throw new Error("Expected a declared-setup decision")
  expect(proposal).toMatchObject({ capability: "signatures", rule: "requires-declared" })
  expect(revocation(proposal, target.entry, date, [])?.fields.signatures)
    .toMatchObject({ status: "pq-opt-in", requires: ["signing-key"] })
})

test.each([
  ["key_exchange", ["signing-key"]], ["key_exchange", ["setting", "signing-key"]],
  ["signatures", ["signing-key", "signing-key"]], ["key_exchange", ["setting", "setting"]],
  ["signatures", "signing-key"], ["signatures", [" signing-key"]], ["signatures", ["unknown"]],
  ["signatures", [null]], ["signatures", null],
] as const)("rejects invalid setup labels in registry, polling and independent revocation %#", async (capability, requires) => {
  const signal = table(capability, requires)
  expect(() => parseSignals(JSON.stringify([signal]))).toThrow("valid")
  const valid = item(capability)
  await expect(updateSignals({ registry: [signal as Signal], catalog: [valid], state: {} }, offline))
    .rejects.toThrow("Invalid status mapping")
  const proposal = change(capability)
  expect(() => revocation(proposal, valid.entry, date, [signal])).toThrow("permitted lower status")
  const invalid = item(capability, requires)
  await expect(updateSignals({ registry: [], catalog: [invalid], state: {} }, offline))
    .rejects.toThrow("Invalid setup requirements")
  expect(() => revocation({ ...proposal, rule: "requires-declared", flag: { ...proposal.flag, kind: "setup-required" } },
    invalid.entry, date, [])).toThrow("valid declared setup requirements")
})

test.each(["not-pq", "needs-info"])("non-setup mappings cannot attach a signing key to %s", (status) => {
  const invalid = table("signatures", ["signing-key"], status)
  expect(() => parseSignals(JSON.stringify([invalid]))).toThrow("valid")
  const entry = item("signatures").entry
  expect(() => revocation(change("signatures"), entry, date, [invalid])).toThrow("permitted lower status")
  const valid = parseSignals(JSON.stringify([table("signatures", undefined, status)]))
  expect(revocation(change("signatures"), entry, date, valid)?.fields.signatures).toMatchObject({ status })
})
