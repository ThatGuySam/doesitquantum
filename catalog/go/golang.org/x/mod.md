---
schema_version: 3
description: "The x/mod packages help Go tools work with modules and checksum databases."
description_source: https://raw.githubusercontent.com/golang/mod/v0.44.0/README.md
latest_known_version: v0.44.0
latest_known_version_source: https://proxy.golang.org/golang.org/x/mod/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-28
applicability:
  value: applicable
  reason_code: direct
  reason: The sumdb/note package signs and verifies checkpoint notes.
aliases: []
registry: go/golang.org/x/mod
id: golang.org/x/mod
name: golang.org/x/mod
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: pq-opt-in
  requires: [api-call]
  since_version: null
  algorithm: ML-DSA-44
  note: Configure an ML-DSA-44 key for checkpoint cosignatures. Version v0.44.0 rejects checkpoints with extension lines. Check the keys a checksum service actually uses.
  sources:
    - url: https://raw.githubusercontent.com/golang/mod/v0.44.0/sumdb/note/note.go
      title: Go x/mod v0.44.0 note verifier selection
      published: null
      accessed: 2026-12-28
      quote: "verify, err := mldsa44Verify(name, key)"
    - url: https://raw.githubusercontent.com/golang/mod/v0.44.0/sumdb/note/mldsa.go
      title: Go x/mod v0.44.0 ML-DSA-44 build requirements
      published: null
      accessed: 2026-12-28
      quote: "//go:build go1.27 && !fips140v1.0"
summary: The sumdb/note package supports ML-DSA-44 checkpoint cosignatures with explicitly configured keys on Go 1.27 or later, except in fips140v1.0 builds.
last_verified: 2026-12-28
confidence: primary
upstream_url: https://go.googlesource.com/mod
dependencies:
  - target: go/golang.org/x/tools
    constraint: v0.53.0
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/mod/@v/v0.44.0.mod
    basis: declared
---

The sumdb/note package supports ML-DSA-44 checkpoint cosignatures with explicitly configured keys on Go 1.27 or later, except in fips140v1.0 builds.
