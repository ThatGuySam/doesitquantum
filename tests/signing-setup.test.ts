import { expect, test } from "bun:test"
import { entryProblems, type Entry } from "../scripts/schema"

const evidence = {
  title: "Fixture documentation", url: "https://example.org/host-key", published: null,
  quote: "The server can use a hybrid signing key.", accessed: "2026-12-29",
}
const key_exchange = { status: "unknown" as const, note: "", since_version: null, algorithm: null, sources: [] }
const signatures = {
  status: "pq-opt-in" as const, note: "The server needs a matching host key.", since_version: "1.0",
  algorithm: "Hybrid signature", sources: [evidence], requires: ["signing-key" as const],
}
const product: Entry = {
  schema_version: 3, ecosystem: "server", id: "fixture", name: "Test server", kind: "software",
  vendor: null, parent: null, uses_public_key_crypto: "yes", confidence: "primary", last_verified: "2026-12-29",
  aliases: [], description: null, description_source: null, status_changed: "2026-12-29",
  latest_known_version: null, latest_known_version_source: null, latest_known_version_checked: null,
  applicability: { value: "applicable", reason_code: "direct", reason: "Signs a handshake." },
  summary: "Hybrid host authentication needs a matching server key.", key_exchange, signatures,
}
const version = { version: "1.0", source: evidence.url, released: null, summary: product.summary, key_exchange, signatures }

test("a signing key is a signature precondition, including for earlier releases", () => {
  expect(entryProblems({ ...product, versions: [version] })).toEqual([])
  for (const candidate of [
    { ...product, key_exchange: signatures },
    { ...product, versions: [{ ...version, key_exchange: signatures }] },
  ]) {
    expect(entryProblems(candidate)).toContainEqual(expect.stringContaining("signing-key applies only to signatures"))
  }
})

test("a signing key cannot be duplicated or used to describe a classical result", () => {
  for (const invalid of [
    { ...signatures, requires: ["signing-key", "signing-key"] },
    { ...signatures, status: "not-pq" },
  ]) {
    expect(entryProblems({ ...product, signatures: invalid })).toContainEqual(expect.stringContaining("signatures.requires"))
  }
})
