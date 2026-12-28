---
schema_version: 3
description: Gonum provides Go packages for linear algebra, statistics and other numerical computations.
description_source: https://raw.githubusercontent.com/gonum/gonum/v0.18.0/doc.go
latest_known_version: v0.18.0
latest_known_version_source: https://proxy.golang.org/gonum.org/v1/gonum/@latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-28
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The numerical packages compute locally without network connections or public-key operations.
aliases: []
registry: go/gonum.org/v1/gonum
id: gonum.org/v1/gonum
name: gonum.org/v1/gonum
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Gonum’s numerical routines do not perform key exchange or digital signing.
last_verified: 2026-12-28
confidence: primary
upstream_url: https://github.com/gonum/gonum
dependencies:
  - target: go/github.com/google/go-cmp
    constraint: v0.6.0
    usage: runtime
    source: https://proxy.golang.org/gonum.org/v1/gonum/@v/v0.18.0.mod
    basis: declared
    phase: build
  - target: go/golang.org/x/tools
    constraint: v0.43.0
    usage: runtime
    source: https://proxy.golang.org/gonum.org/v1/gonum/@v/v0.18.0.mod
    basis: declared
    relationship: context
    scope: Gonum imports the integer-set container in its statistical routines.
  - target: go/gonum.org/v1/plot
    constraint: v0.17.0
    usage: runtime
    source: https://proxy.golang.org/gonum.org/v1/gonum/@v/v0.18.0.mod
    basis: declared
    relationship: context
    scope: The window leakage plotting command uses this module to draw charts.
---

Gonum’s numerical routines do not perform key exchange or digital signing.

The [package overview](https://raw.githubusercontent.com/gonum/gonum/v0.18.0/doc.go) describes the numerical and scientific libraries. The graph package uses hashes for [RDF dataset canonicalization](https://raw.githubusercontent.com/gonum/gonum/v0.18.0/graph/formats/rdf/urna.go). Its [statistics package](https://raw.githubusercontent.com/gonum/gonum/v0.18.0/stat/distmv/studentst.go) imports the integer-set container from golang.org/x/tools.
