---
schema_version: 3
description: Package goquery implements features similar to jQuery.
description_source: https://pkg.go.dev/github.com/puerkitobio/goquery
latest_known_version: v1.14.0
latest_known_version_source: https://proxy.golang.org/github.com/puerkitobio/goquery/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases: []
registry: go/github.com/puerkitobio/goquery
dependencies:
  - target: go/github.com/andybalholm/cascadia
    constraint: v1.3.5
    usage: runtime
    source: https://proxy.golang.org/github.com/puerkitobio/goquery/@v/v1.14.0.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.62.0
    usage: runtime
    source: https://proxy.golang.org/github.com/puerkitobio/goquery/@v/v1.14.0.mod
    basis: declared
id: "github.com/puerkitobio/goquery"
name: "github.com/puerkitobio/goquery"
kind: "package"
ecosystem: "go"
vendor: "PuerkitoBio"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/PuerkitoBio/goquery"
      title: "PuerkitoBio/goquery repository description"
      published: null
      accessed: "2026-12-03"
      quote: "A little like that j-thing, only in Go."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/PuerkitoBio/goquery"
      title: "PuerkitoBio/goquery repository description"
      published: null
      accessed: "2026-12-03"
      quote: "A little like that j-thing, only in Go."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
