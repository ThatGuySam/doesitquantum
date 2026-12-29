---
schema_version: 3
description: GORM Sqlite Driver.
description_source: https://pkg.go.dev/gorm.io/driver/sqlite
latest_known_version: v1.6.0
latest_known_version_source: https://proxy.golang.org/gorm.io/driver/sqlite/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Local SQLite driver; no network and no public-key use.
aliases: []
registry: go/gorm.io/driver/sqlite
id: gorm.io/driver/sqlite
name: gorm.io/driver/sqlite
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
summary: Local SQLite driver; no network and no public-key use.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/go-gorm/sqlite
dependencies:
  - target: go/github.com/mattn/go-sqlite3
    constraint: v1.14.22
    usage: runtime
    source: https://proxy.golang.org/gorm.io/driver/sqlite/@v/v1.6.0.mod
    basis: declared
  - target: go/gorm.io/gorm
    constraint: v1.30.0
    usage: runtime
    source: https://proxy.golang.org/gorm.io/driver/sqlite/@v/v1.6.0.mod
    basis: declared
    relationship: context
    scope: The dialect initializes a GORM connection pool with the sqlite3 driver unless the caller supplies a driver or pool.
---

Local SQLite driver; no network and no public-key use.
