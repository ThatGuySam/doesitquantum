---
schema_version: 3
description: "Purell normalizes URLs in Go applications."
description_source: https://raw.githubusercontent.com/PuerkitoBio/purell/v1.2.2/README.md
latest_known_version: v1.2.2
latest_known_version_source: https://proxy.golang.org/github.com/!puerkito!bio/purell/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package normalizes URLs as text.
aliases: []
registry: go/github.com/PuerkitoBio/purell
id: github.com/PuerkitoBio/purell
name: github.com/PuerkitoBio/purell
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
summary: The package normalizes URLs as text.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/PuerkitoBio/purell
dependencies:
  - target: go/golang.org/x/net
    constraint: v0.17.0
    usage: runtime
    source: https://proxy.golang.org/github.com/!puerkito!bio/purell/@v/v1.2.2.mod
    basis: declared
    relationship: context
    scope: Purell converts host names to ASCII with the IDNA package.
  - target: go/golang.org/x/text
    constraint: v0.13.0
    usage: runtime
    source: https://proxy.golang.org/github.com/!puerkito!bio/purell/@v/v1.2.2.mod
    basis: declared
    relationship: context
    scope: Purell folds character widths and normalizes the host name before IDNA conversion.
---

The package normalizes URLs as text.
