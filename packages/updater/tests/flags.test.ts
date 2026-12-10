import { expect, test } from "bun:test"
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { entryFile, entryKey, parseEntryFields, renderEntry } from "../../../scripts/entry-text"
import { flagIdentity, openFlags, parseFlags } from "../../../scripts/flags"
import type { Entry } from "../../../scripts/schema"
import { applyJsonl } from "../src/local"
import { encodeChanges, type RevokeChange } from "../src/core/types"

const date = "2026-12-09"
const base = parseEntryFields(await Bun.file(new URL("./fixtures/catalog/npm/axios.md", import.meta.url)).text()).entry
const url = "https://example.com/readiness"
const shard = {
  id: "vendor-table", kind: "html", extract: { type: "table-row" }, title: "Vendor readiness",
  authority: "first-party", url, capability: "key_exchange", entries: ["npm/axios"],
  status_map: { "Opt in": { status: "pq-opt-in", requires: ["setting"] }, "Yes": { status: "pq-default" } },
}

function green(id = base.id): Entry {
  return { ...base, id, name: id, registry: `npm/${id}`, upstream_url: "https://example.com/",
    key_exchange: { ...base.key_exchange, status: "pq-default" } }
}

function catalog(entries: Entry[], check: (root: string) => void) {
  const root = mkdtempSync(join(tmpdir(), "diq-flags-"))
  try {
    for (const entry of entries) {
      const path = join(root, entryFile(entry))
      mkdirSync(dirname(path), { recursive: true })
      writeFileSync(path, renderEntry(entry))
    }
    mkdirSync(join(root, "scripts"))
    writeFileSync(join(root, "scripts/duplicate-allowlist.json"), "{}\n")
    check(root)
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
}

function revoke(entry = green(), signal = shard.id): RevokeChange {
  return {
    op: "revoke", key: entryKey(entry), path: entryFile(entry), capability: "key_exchange", rule: "first-party-table",
    method: `signals:${signal}`,
    flag: { kind: "vendor-table-contradicts", severity: "revoke-candidate", signal, observed: "Opt in",
      summary: "The vendor's readiness table says opt in.", entry_status: "pq-default" },
    evidence: ["2026-12-08T12:00:00Z", "2026-12-09T12:00:00Z"].map((retrieved_at) =>
      ({ url, retrieved_at, sha256: "a".repeat(64), matches: 1, http_status: 200, value: "Opt in" })),
  }
}

function apply(root: string, changes: Parameters<typeof encodeChanges>[0]) {
  return applyJsonl(root, encodeChanges(changes), { date, dryRun: false })
}

test("records flags once and allows agent resolutions with a reason", () => catalog([green()], (root) => {
  const { rule: _rule, ...rest } = revoke()
  const change = { ...rest, op: "flag" } as const
  expect(apply(root, [change]).files).toEqual(["flags.jsonl"])
  expect(apply(root, [change]).files).toEqual([])
  const text = readFileSync(join(root, "flags.jsonl"), "utf8")
  const [record] = parseFlags(text)
  const id = new Bun.CryptoHasher("sha256").update(flagIdentity(change.key, change.capability, change.flag)).digest("hex").slice(0, 16)
  expect(record).toMatchObject({ id, state: "open", opened: date })
  const resolution = { ...rest, op: "flag", id, state: "resolved", reason: "Confirmed in the vendor documentation." } as const
  expect(apply(root, [resolution]).files).toEqual([])
  const agent = { ...resolution, method: "agent:review vendor guidance" }
  expect(apply(root, [agent]).files).toEqual(["flags.jsonl"])
  const final = readFileSync(join(root, "flags.jsonl"), "utf8")
  expect(final.startsWith(text)).toBe(true)
  expect(openFlags(parseFlags(final)).size).toBe(0)
  expect(apply(root, [agent]).files).toEqual([])
}))

test("requires a valid rule and two dated readings before revoking green", () => catalog([green()], (root) => {
  const change = revoke()
  const malformed = applyJsonl(root, JSON.stringify({ ...change, rule: "handshake-observation" }), { date, dryRun: false })
  expect(malformed.results[0]?.reason).toBe("Invalid revoke change")
  expect(apply(root, [change]).results[0]?.reason).toContain("registered first-party table")
  writeFileSync(join(root, "signals.json"), JSON.stringify([shard]))
  expect(apply(root, [{ ...change, evidence: change.evidence.slice(0, 1) }]).results[0]?.reason).toContain("24 hours")
  const applied = apply(root, [change])
  expect(applied.files).toEqual([change.path, "changelog.jsonl", "flags.jsonl"])
  const { entry } = parseEntryFields(readFileSync(join(root, change.path), "utf8"))
  expect(entry.key_exchange).toMatchObject({ status: "pq-opt-in", requires: ["setting"] })
  expect(entry.key_exchange.sources.at(-1)).toMatchObject({ url, quote: "Opt in" })
  expect(parseFlags(readFileSync(join(root, "flags.jsonl"), "utf8"))[0]).toMatchObject({
    state: "revoked", from: "pq-default", to: "pq-opt-in", method: "auto-revoke:first-party-table",
  })
  expect(JSON.parse(readFileSync(join(root, "changelog.jsonl"), "utf8"))).toMatchObject({
    type: "status", from: "pq-default", to: "pq-opt-in", method: "auto-revoke:first-party-table",
  })
  expect(apply(root, [change]).files).toEqual([])
  expect(apply(root, [{
    op: "set", key: change.key, path: change.path, method: "agent:restore reviewed status",
    fields: { key_exchange: green().key_exchange }, evidence: change.evidence,
    changelog: { type: "status", capability: "key_exchange", from: "pq-opt-in", to: "pq-default",
      summary: "Restored the previous status after review." },
  }]).files).toContain(change.path)
  expect(apply(root, [change]).files).toContain(change.path)
  const [first, second, ...extra] = parseFlags(readFileSync(join(root, "flags.jsonl"), "utf8"))
  expect(extra).toEqual([])
  expect(second).toMatchObject({ id: first?.id, state: "revoked", from: "pq-default", to: "pq-opt-in" })
}))

test("turns all revokes into flags if a run proposes more than five or one signal proposes more than two", () => {
  const entries = ["a", "b", "c", "d", "e", "f"].map((suffix) => {
    const entry = green(`fixture-${suffix}`)
    return { ...entry, vendor: null }
  })
  for (const changes of [entries.map((entry, i) => revoke(entry, `signal-${i}`)), entries.slice(0, 3).map((entry) => revoke(entry))]) {
    catalog(entries, (root) => {
      const signals = Map.groupBy(changes, ({ flag }) => flag.signal)
      writeFileSync(join(root, "signals.json"), JSON.stringify([...signals].map(([id, items]) =>
        ({ ...shard, id, entries: items.map(({ key }) => key) }))))
      expect(apply(root, changes).files).toEqual(["flags.jsonl"])
      const records = parseFlags(readFileSync(join(root, "flags.jsonl"), "utf8"))
      expect(records).toHaveLength(changes.length)
      expect(records.every(({ state, severity }) => state === "open" && severity === "revoke-candidate")).toBe(true)
    })
  }
})

test("applies declared setup to a green entry as a guarded revoke", () => {
  const entry = green()
  entry.key_exchange.requires = ["flag"]
  catalog([entry], (root) => {
    const change = revoke(entry)
    const result = apply(root, [{ ...change, rule: "requires-declared", method: "setup-audit",
      flag: { ...change.flag, kind: "setup-required", signal: "declared-setup", observed: "flag" } }])
    expect(result.results[0]?.status).toBe("applied")
    expect(parseEntryFields(readFileSync(join(root, change.path), "utf8")).entry.key_exchange)
      .toMatchObject({ status: "pq-opt-in", requires: ["flag"] })
  })
})

test("missing evidence requires both page variants for every quote across seven days", () => {
  const entry = green()
  const quote = "Hybrid key exchange is the default."
  entry.key_exchange.sources = [{ url, quote, title: "Vendor readiness", published: null, accessed: date }]
  catalog([entry], (root) => {
    const change = revoke(entry)
    const candidate: RevokeChange = { ...change, rule: "evidence-gone", method: "quotes:evidence-gone",
      flag: { ...change.flag, kind: "quote-missing", observed: quote },
      evidence: change.evidence.map((receipt) => ({ ...receipt, quote_missing: { quote, html: true, markdown: true } })),
    }
    expect(apply(root, [candidate]).results[0]?.reason).toContain("seven days")
    candidate.evidence[0]!.retrieved_at = "2026-12-02T12:00:00Z"
    expect(apply(root, [{ ...candidate, evidence: candidate.evidence.map((receipt) => ({ ...receipt, http_status: 403 })) }])
      .results[0]?.reason).toContain("HTTP 200")
    expect(apply(root, [candidate]).files).toContain(change.path)
    const after = parseEntryFields(readFileSync(join(root, change.path), "utf8")).entry
    expect(after.key_exchange.status).toBe("needs-info")
    expect(after.key_exchange.note).toContain("checked 2026-12-02 and 2026-12-09")
  })
})
