---
schema_version: 3
description: "GoConvey runs Go tests and displays their results in the terminal or a browser."
description_source: https://raw.githubusercontent.com/smartystreets/goconvey/v1.8.1/README.md
latest_known_version: v1.8.1
latest_known_version_source: https://proxy.golang.org/github.com/smartystreets/goconvey/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Test framework; its optional web UI is a localhost dev server, treated as test tooling.
aliases: []
registry: go/github.com/smartystreets/goconvey
id: github.com/smartystreets/goconvey
name: github.com/smartystreets/goconvey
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
summary: Test framework; its optional web UI is a localhost dev server, treated as test tooling.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/smartystreets/goconvey
dependencies:
  - target: go/github.com/jtolds/gls
    constraint: v4.20.0+incompatible
    usage: runtime
    source: https://proxy.golang.org/github.com/smartystreets/goconvey/@v/v1.8.1.mod
    basis: declared
  - target: go/github.com/smarty/assertions
    constraint: v1.15.0
    usage: runtime
    source: https://proxy.golang.org/github.com/smartystreets/goconvey/@v/v1.8.1.mod
    basis: declared
  - target: go/golang.org/x/tools
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/github.com/smartystreets/goconvey/@v/v1.8.1.mod
    basis: declared
---

Test framework; its optional web UI is a localhost dev server, treated as test tooling.
