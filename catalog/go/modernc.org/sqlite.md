---
schema_version: 3
description: Package sqlite is a sql/database driver using a CGo-free port of the C SQLite3 library.
description_source: https://pkg.go.dev/modernc.org/sqlite
latest_known_version: v1.64.0
latest_known_version_source: https://proxy.golang.org/modernc.org/sqlite/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package exposes embedded SQLite through the database/sql driver interface.
aliases: []
registry: go/modernc.org/sqlite
dependencies:
  - target: go/github.com/google/pprof
    constraint: v0.0.0-20261016150608-1facf8f91b50
    usage: runtime
    source: https://proxy.golang.org/modernc.org/sqlite/@v/v1.64.0.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.49.0
    usage: runtime
    source: https://proxy.golang.org/modernc.org/sqlite/@v/v1.64.0.mod
    basis: declared
  - target: go/modernc.org/fileutil
    constraint: v1.4.0
    usage: runtime
    source: https://proxy.golang.org/modernc.org/sqlite/@v/v1.64.0.mod
    basis: declared
  - target: go/modernc.org/libc
    constraint: v1.80.1
    usage: runtime
    source: https://proxy.golang.org/modernc.org/sqlite/@v/v1.64.0.mod
    basis: declared
  - target: go/modernc.org/mathutil
    constraint: v1.7.1
    usage: runtime
    source: https://proxy.golang.org/modernc.org/sqlite/@v/v1.64.0.mod
    basis: declared
id: "modernc.org/sqlite"
name: "modernc.org/sqlite"
kind: "package"
ecosystem: "go"
vendor: "Project maintainers"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://gitlab.com/cznic/sqlite/-/raw/master/README.md
      title: gitlab.com · README.md
      published: null
      accessed: 2026-12-03
      quote: Pure-Go SQLite, no cgo
    - url: https://pkg.go.dev/modernc.org/sqlite@v1.64.0
      title: modernc SQLite v1.64.0 docs
      published: null
      accessed: 2026-12-10
      quote: CGo-free port of the C SQLite3 library
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://gitlab.com/cznic/sqlite/-/raw/master/README.md
      title: gitlab.com · README.md
      published: null
      accessed: 2026-12-03
      quote: Pure-Go SQLite, no cgo
    - url: https://pkg.go.dev/modernc.org/sqlite@v1.64.0
      title: modernc SQLite v1.64.0 docs
      published: null
      accessed: 2026-12-10
      quote: CGo-free port of the C SQLite3 library
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
