import { describe, expect, test } from "bun:test"
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { lookupEntry } from "../src/cli"
import { loadEntries } from "../src/data"
import { readKexInit } from "../src/probe-ssh"
import { buildClientHello, readServerAnswer } from "../src/probe-tls"
import { scan } from "../src/scan"
import type { Capability, Entry } from "../src/types"
import { entryProblems } from "../src/validate"
import { assessEntry, statusAtVersion, verdict } from "../src/verdict"
import { compareVersions } from "../src/version"

function capability(status: Capability["status"], since: string | null = null): Capability {
  const sources =
    status === "unknown" || status === "not-applicable"
      ? []
      : [
          {
            url: "https://example.com/notes",
            title: "notes",
            published: null,
            accessed: "2026-12-03",
          },
        ]
  return { status, since_version: since, algorithm: null, note: "", sources }
}

function entry(id: string, ecosystem: string, kex: Capability, sig: Capability): Entry {
  return {
    id,
    name: id,
    kind: "package",
    ecosystem,
    vendor: null,
    parent: null,
    uses_public_key_crypto: kex.status === "not-applicable" ? "no" : "yes",
    key_exchange: kex,
    signatures: sig,
    summary: "test entry",
    last_verified: "2026-12-03",
    confidence: "primary",
  }
}

function serverHello(extensions: number[], retry = false): Uint8Array {
  const random = retry
    ? Buffer.from("cf21ad74e59a6111be1d8c021e65b891c2a211167abb8c5e079e09e2c8a8339c", "hex")
    : new Uint8Array(32).fill(7)
  const body = [
    3,
    3,
    ...random,
    0,
    0x13,
    0x01,
    0,
    0,
    extensions.length,
    ...extensions,
  ]
  const handshake = [2, 0, 0, body.length, ...body]
  return Uint8Array.from([0x16, 3, 3, 0, handshake.length, ...handshake])
}

function list(text: string): number[] {
  return [0, 0, 0, text.length, ...Buffer.from(text)]
}

describe("published data", () => {
  test("every data file is valid and entry paths are unique", async () => {
    const { entries, problems } = await loadEntries()
    expect(problems).toEqual([])
    expect(entries.length).toBeGreaterThan(0)
  })

  test("a parent named by an entry exists or is a known provider", async () => {
    const { entries } = await loadEntries()
    const ids = new Set(entries.map((candidate) => candidate.id))
    const providers = new Set(["aws", "azure", "gcp", "cloudflare"])
    for (const candidate of entries) {
      if (candidate.parent !== null) {
        expect(ids.has(candidate.parent) || providers.has(candidate.parent)).toBe(true)
      }
    }
  })
})

describe("validation", () => {
  test("a claim without a source is rejected", () => {
    const bad = entry(
      "x",
      "npm",
      { ...capability("pq-default"), sources: [] },
      capability("unknown"),
    )
    expect(entryProblems(bad)).toContain(
      'key_exchange: status "pq-default" needs at least one source',
    )
  })

  test("unknown needs no source", () => {
    expect(entryProblems(entry("x", "npm", capability("unknown"), capability("unknown")))).toEqual(
      [],
    )
  })

  test("a non-https source is rejected", () => {
    const bad = entry("x", "npm", capability("not-pq"), capability("unknown"))
    const first = bad.key_exchange.sources[0]
    if (first !== undefined) first.url = "http://example.com"
    expect(entryProblems(bad).join(" ")).toContain("must be an https URL")
  })
})

describe("verdict", () => {
  test("key exchange drives green and authentication drives the extra badge", () => {
    const example = (status: Capability["status"]) =>
      assessEntry(entry("a", "npm", capability("pq-default"), capability(status)))
    expect(example("pq-default")).toMatchObject({ status: "yes", fullyPostQuantum: true })
    expect(example("not-applicable")).toMatchObject({ status: "yes", fullyPostQuantum: true })
    expect(example("not-pq")).toMatchObject({ status: "yes", fullyPostQuantum: false })
    expect(example("unknown")).toMatchObject({ status: "yes", fullyPostQuantum: false })
    expect(assessEntry(entry("a", "npm", capability("unknown"), capability("pq-default"))))
      .toMatchObject({ status: "unknown", fullyPostQuantum: false })
    expect(assessEntry(entry("a", "npm", capability("not-applicable"), capability("pq-default"))))
      .toMatchObject({ status: "not-applicable", fullyPostQuantum: true })
    expect(assessEntry(entry("a", "npm", capability("not-applicable"), capability("not-applicable"))))
      .toMatchObject({ status: "not-applicable", fullyPostQuantum: false })
  })

  test("preserves the evidence origin per capability", () => {
    const fixture = {
      ...entry("api", "cloud", capability("pq-default"), capability("not-pq")),
      vendor: "Stripe",
    }
    const vendor = {
      url: "https://docs.stripe.com/",
      title: "Stripe docs",
      accessed: "2026-12-03",
      published: null,
    }
    const observed = { ...vendor, title: "Observed handshake", accessed: "2026-12-02" }
    fixture.key_exchange.sources = [vendor]
    fixture.signatures.sources = [observed]
    expect(assessEntry(fixture)).toMatchObject({
      keyExchange: { basis: "vendor" },
      signatures: { basis: "observed" },
    })
    fixture.key_exchange.sources.push(observed)
    expect(assessEntry(fixture).keyExchange).toMatchObject({
      basis: "both",
      evidence: "Reported by Stripe and observed 2026-12-02",
    })
  })

  test("only substantiated negatives get red and unverified claims get orange", () => {
    const fixture = entry("a", "npm", capability("not-pq"), capability("unknown"))
    expect(assessEntry({ ...fixture, confidence: "secondary" })).toMatchObject({
      status: "needs-info", keyExchange: { basis: "others" },
    })
    expect(assessEntry({ ...fixture, confidence: "unverified" })).toMatchObject({
      status: "needs-info", keyExchange: { basis: "unverified" }, signatures: { status: "unknown" },
    })
    fixture.key_exchange.sources = []
    expect(assessEntry(fixture)).toMatchObject({ status: "unknown", keyExchange: { basis: "none" } })
    fixture.key_exchange = { ...capability("needs-info"), note: "The sources disagree." }
    expect(verdict(fixture)).toBe("needs-info")
  })

  test("opt-in, absent, unknown and not applicable", () => {
    expect(verdict(entry("a", "npm", capability("pq-opt-in"), capability("not-pq")))).toBe("setup")
    expect(verdict(entry("a", "npm", capability("not-pq"), capability("unknown")))).toBe("no")
    expect(verdict(entry("a", "npm", capability("unknown"), capability("unknown")))).toBe("unknown")
    expect(
      verdict(entry("a", "npm", capability("not-applicable"), capability("not-applicable"))),
    ).toBe("not-applicable")
  })
})

describe("versions", () => {
  test("compares dotted versions and ranges by their first number", () => {
    expect(compareVersions("3.5.0", "3.5")).toBe(0)
    expect(compareVersions("^2.1.0", "3.0.0")).toBeLessThan(0)
    expect(compareVersions("v10.6p1", "10.0")).toBeGreaterThan(0)
    expect(compareVersions("latest", "1.0")).toBeNull()
  })

  test("a version below since_version needs its own evidence", () => {
    const kex = capability("pq-default", "3.0.0")
    expect(statusAtVersion(kex, "2.9.9")).toBe("needs-info")
    expect(statusAtVersion(kex, "3.0.1")).toBe("pq-default")
    expect(statusAtVersion(kex, null)).toBe("pq-default")
    expect(statusAtVersion(kex, "latest")).toBe("pq-default")
  })
})

describe("scan", () => {
  const catalog = [
    entry("widget-tls", "npm", capability("pq-default", "3.0.0"), capability("not-pq")),
    entry("old-crypto", "npm", capability("not-pq"), capability("not-pq")),
    entry("left-pad", "npm", capability("not-applicable"), capability("not-applicable")),
    entry("fast-kem", "crates", capability("pq-default", "0.5"), capability("not-applicable")),
    entry("fast-kem", "pypi", capability("pq-default", "1.0"), capability("not-applicable")),
    {
      ...entry("nginx", "server", capability("pq-opt-in"), capability("not-pq")),
      kind: "server" as const,
    },
    {
      ...entry("go", "runtime", capability("pq-default", "1.24"), capability("unknown")),
      kind: "runtime" as const,
    },
  ]
  const report = scan(join(import.meta.dir, "fixtures", "app"), catalog)
  const find = (ecosystem: string, name: string) =>
    report.findings.find((f) => f.dependency.ecosystem === ecosystem && f.dependency.name === name)

  test("the lockfile version wins over the manifest range", () => {
    const widget = find("npm", "widget-tls")
    expect(widget?.dependency.version).toBe("3.0.1")
    expect(widget?.keyExchange).toBe("pq-default")
  })

  test("an older installed version needs its own evidence", () => {
    expect(find("crates", "fast-kem")?.keyExchange).toBe("needs-info")
    expect(find("runtime", "go")?.keyExchange).toBe("needs-info")
  })

  test("python names are normalised and extras ignored", () => {
    expect(find("pypi", "fast-kem")?.keyExchange).toBe("pq-default")
  })

  test("a Dockerfile base image matches a server entry and scratch is skipped", () => {
    expect(find("image", "nginx")?.entry.id).toBe("nginx")
    expect(report.findings.some((f) => f.dependency.name === "scratch")).toBe(false)
  })

  test("packages missing from the catalog are reported as unlisted, not passed", () => {
    const names = report.unlisted.map((dependency) => dependency.name)
    expect(names).toContain("serde")
    expect(names).toContain("requests")
    expect(names).toContain("golang.org/x/crypto")
  })
})

describe("Go module history", () => {
  const dir = join(import.meta.dir, "fixtures", "go-history")
  const old = "go/example.org/lib/v2"
  const current = "go/example.org/lib/v3"
  const na = capability("not-applicable")
  const local = { value: "not-applicable", reason_code: "no-network-no-public-key", reason: "Local only." } as const
  const indirect = { value: "applicable", reason_code: "dependency", reason: "Uses a provider." } as const
  const release = { registry: old, version: "v2.4.0", summary: "Old release.", released: null,
    source: "https://example.org/v2", key_exchange: na, signatures: na, applicability: local }
  const product: Entry = {
    ...entry("example.org/lib", "go", na, na), name: "Library", registry: current,
    aliases: [old, current, "go/former"], versions: [release], latest_known_version: "v3.0.1",
    applicability: indirect, dependency_assessment: { status: "not-pq", note: "Current supplier.", waiting_on: [] },
  }

  test("Go module names are case-sensitive and must have a unique owner", () => {
    const other = { ...product, id: "other.org/owner", registry: "go/other.org/owner", aliases: [] }
    const cased = { ...release, registry: "go/example.org/Lib/v2" }
    expect(scan(dir, [{ ...product, aliases: [], versions: [cased] }]).unlisted.map(d => d.name))
      .toEqual(["example.org/lib/v2"])
    expect(scan(dir, [product, other]).unlisted.map(d => d.name)).toEqual(["example.org/lib/v2"])
  })

  function scanManifest(text: string, sibling?: string) {
    const root = mkdtempSync(join(tmpdir(), "diq-go-"))
    try {
      writeFileSync(join(root, "go.mod"), text)
      if (sibling) {
        mkdirSync(join(root, "other"))
        writeFileSync(join(root, "other", "go.mod"), sibling)
      }
      return scan(root, [product])
    } finally {
      rmSync(root, { recursive: true, force: true })
    }
  }

  test("only requirements introduce modules, including quoted roots and indirect pins", () => {
    const report = scanManifest(`
        module example.org/project
        go 1.25.1 // minimum
        toolchain go1.26.0
        require "go.example.org" "v1.0.0"
        require ( // also check indirect modules
          example.org/Lib/v2 v2.4.0 // indirect
          "example.org/lib/v2" v2.4.0
        ) // end
        exclude (
          example.org/lib/v3 v3.0.1
        )
        replace (
          example.org/unused v1.0.0 => example.org/Fork v1.1.0
        )
        // require example.org/skipped v1.0.0
      `)
    expect(report.dependencies).toBe(4)
    expect(report.findings.map((row) => row.entry.summary)).toEqual([release.summary])
    expect(report.unlisted.map((d) => [d.name, d.version, d.exact])).toEqual([
      ["go", "1.25.1", false],
      ["go.example.org", "v1.0.0", true],
      ["example.org/Lib/v2", "v2.4.0", true],
    ])
  })

  test("version-specific replacements override wildcards without chaining or changing case", () => {
    const report = scanManifest(`
        replace example.org/a v1.0.0 => "example.org/lib/v2" "v2.4.0"
        require (
          example.org/a v1.0.0
          example.org/lib/v3 v3.0.1
          example.org/b v1.0.0
        )
        replace (
          example.org/a => example.org/other v1.0.1
          example.org/lib/v2 => ../local
          "example.org/lib/v3" => example.org/Fork v0.0.0-20240403020100-123456789abc
          example.org/b v1.1.0 => ../different
        )
      `)
    expect(report.findings.map((row) => row.entry.summary)).toEqual([release.summary])
    expect(report.unlisted.map((d) => [d.name, d.version, d.exact])).toEqual([
      ["example.org/Fork", "v0.0.0-20240403020100-123456789abc", true],
      ["example.org/b", "v1.0.0", true],
    ])
  })

  test("local replacements stay unknown beside exact pins in other manifests", () => {
    const report = scanManifest(
      `require example.org/lib/v2 v2.4.0
         require example.org/lib/v3 v3.0.1
         replace example.org/lib/v2 => "../private path"
         replace example.org/lib/v3 => example.org/other v1.0.0
         replace example.org/lib/v3 v3.0.1 => ./private`,
      "require example.org/lib/v3 v3.0.1",
    )
    expect(report.dependencies).toBe(3)
    expect(report.findings.map((row) => row.dependency.file)).toEqual([join("other", "go.mod")])
    expect(report.unlisted).toEqual(
      ["example.org/lib/v2", "example.org/lib/v3"].map((name) => ({
        name,
        ecosystem: "go",
        version: null,
        exact: false,
        file: "go.mod",
      })),
    )
    expect(JSON.stringify(report)).not.toContain("private path")
  })

  test("an excluded requirement has no selected version and unrelated exclusions do not suppress a pin", () => {
    const report = scanManifest(`
        exclude example.org/lib/v2 v2.4.0
        require example.org/lib/v2 v2.4.0
        require example.org/lib/v3 v3.0.1
        exclude example.org/lib/v3 v3.0.0
      `)
    expect(report.findings.map((row) => row.dependency.name)).toEqual(["example.org/lib/v3"])
    expect(report.unlisted).toEqual([
      { ecosystem: "go", name: "example.org/lib/v2", version: null, exact: false, file: "go.mod" },
    ])
  })

  test("conflicting targets and unresolved versions cannot select release evidence", () => {
    const report = scanManifest(`
        require example.org/lib/v2 v2.4.0
        replace example.org/lib/v2 => example.org/first v1.0.0
        replace example.org/lib/v2 => example.org/second v1.0.0
        require example.org/lib/v3 latest
      `)
    expect(report.findings).toEqual([])
    expect(report.unlisted.map((d) => [d.name, d.version, d.exact])).toEqual([
      ["example.org/lib/v2", null, false],
      ["example.org/lib/v3", null, false],
    ])
  })

  test("Go byte and Unicode escapes keep quoted local replacements from exposing a published pin", () => {
    const report = scanManifest(String.raw`
        require "example.org/\154ib/v2" v2.4.0
        replace "example.org/\x6cib/v2" "v2.4.\u0030" => "../local tree"
      `)
    expect(report.findings).toEqual([])
    expect(report.unlisted).toEqual([
      { ecosystem: "go", name: "example.org/lib/v2", version: null, exact: false, file: "go.mod" },
    ])
  })

  test("one scan separates the local release from current dependencies", () => {
    const [prior, active] = scan(dir, [product]).findings
    expect(prior?.entry.summary).toBe(release.summary)
    expect(prior?.entry.versions).toEqual([release])
    expect(prior?.entry.latest_known_version).toBeNull()
    expect(prior?.entry.applicability).toEqual(local)
    expect(prior?.entry.dependency_assessment).toBeUndefined()
    expect(prior?.dependencies).toBeUndefined()
    expect(active?.dependencies).toBe("not-pq")
    expect(product.dependency_assessment?.status).toBe("not-pq")
  })

  test("only the exact registry and version can provide historical evidence", () => {
    const wrong = { ...release, version: "v2.4.1" }
    const sameVersion = { ...release, registry: "go/other.org/lib/v2" }
    const [prior] = scan(dir, [{ ...product, applicability: local, aliases: [], versions: [sameVersion, wrong] }]).findings
    expect(prior?.keyExchange).toBe("needs-info")
    expect(prior?.signatures).toBe("needs-info")
    expect(prior?.dependencies).toBeUndefined()
    expect(prior?.entry.applicability?.value).toBe("applicable")
  })

  test("an archived dependency-only pin cannot reuse a matching version on another module", () => {
    const archive = { ...release, applicability: indirect }
    const [prior] = scan(dir, [{ ...product, latest_known_version: archive.version, versions: [archive] }]).findings
    expect(prior?.dependencies).toBe("needs-info")
    expect(prior?.entry.dependency_assessment).toBeUndefined()
  })

  test("an old pin on the active path keeps its own evidence and applicability", () => {
    const archive = { ...release, applicability: { ...indirect, reason_code: "direct" as const },
      key_exchange: capability("not-pq") }
    const [prior] = scan(dir, [{ ...product, registry: old, latest_known_version: "v2.4.1",
      applicability: local, versions: [archive], dependency_assessment: undefined }]).findings
    expect(prior?.keyExchange).toBe("not-pq")
    expect(prior?.entry.applicability?.value).toBe("applicable")
  })

  test("show disambiguates archived paths while ordinary aliases and the current path still work", () => {
    for (const path of [old, "EXAMPLE.ORG/lib/v2"]) {
      expect(() => lookupEntry([product], path)).toThrow("v2.4.0")
      expect(() => lookupEntry([product], path)).toThrow(`show ${current}`)
    }
    const root = { ...product, id: old.slice(3), aliases: [] }
    expect(() => lookupEntry([root], old)).toThrow("v2.4.0")
    expect(lookupEntry([root], current)).toBe(root)
    for (const path of ["Library", "go/former", "former", current]) expect(lookupEntry([product], path)).toBe(product)
  })
})

describe("TLS probe", () => {
  test("the ClientHello offers only hybrid groups and no key share", () => {
    const hello = buildClientHello("example.com")
    const hex = Buffer.from(hello).toString("hex")
    expect(hello[0]).toBe(0x16)
    expect(hex).toContain("000a0008000611ec11eb11ed")
    expect(hex).toContain("003300020000")
    expect(hex).toContain(Buffer.from("example.com").toString("hex"))
  })

  test("a retry request naming a hybrid group means supported", () => {
    const answer = serverHello([0, 43, 0, 2, 3, 4, 0, 51, 0, 2, 0x11, 0xec], true)
    expect(readServerAnswer(answer)).toEqual({ result: "hybrid", group: "X25519MLKEM768" })
  })

  test("TLS alerts leave hybrid support inconclusive", () => {
    for (const code of [40, 47, 70, 80, 109, 112, 255]) {
      expect(readServerAnswer(Uint8Array.from([0x15, 3, 3, 0, 2, 2, code]))?.result).toBe("error")
    }
  })

  test("an older ServerHello did not select a hybrid group", () => {
    expect(readServerAnswer(serverHello([]))?.result).toBe("no-hybrid")
  })

  test("a malformed extension cannot look like a hybrid retry", () => {
    const answer = serverHello([0, 43, 0, 2, 3, 4, 0, 51, 0, 3, 0x11, 0xec], true)
    expect(readServerAnswer(answer)?.result).toBe("error")
  })

  test("an incomplete record waits for more bytes", () => {
    expect(readServerAnswer(Uint8Array.from([0x16, 3, 3, 0, 50, 2]))).toBeNull()
  })
})

describe("SSH probe", () => {
  test("reads the key exchange and host key lists from KEXINIT", () => {
    const kex = "mlkem768x25519-sha256,curve25519-sha256"
    const keys = "ssh-ed25519"
    const packet = Uint8Array.from([
      0,
      0,
      0,
      0,
      4,
      20,
      ...Array.from({ length: 16 }, () => 1),
      ...list(kex),
      ...list(keys),
    ])
    expect(readKexInit(packet)).toEqual({ kex: kex.split(","), hostKeys: [keys] })
  })
})
