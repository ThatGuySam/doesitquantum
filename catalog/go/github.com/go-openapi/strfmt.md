---
schema_version: 3
description: Package strfmt contains custom string formats.
description_source: https://pkg.go.dev/github.com/go-openapi/strfmt
latest_known_version: v0.29.0
latest_known_version_source: https://proxy.golang.org/github.com/go-openapi/strfmt/@latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: String format types and validation; pure computation.
aliases: []
registry: go/github.com/go-openapi/strfmt
id: github.com/go-openapi/strfmt
name: github.com/go-openapi/strfmt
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
summary: String format types and validation; pure computation.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/go-openapi/strfmt
dependencies:
  - target: go/github.com/go-openapi/errors
    constraint: v0.22.9
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/strfmt/@v/v0.29.0.mod
    basis: declared
  - target: go/github.com/go-openapi/testify/v2
    constraint: v2.9.1
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/strfmt/@v/v0.29.0.mod
    basis: declared
  - target: go/github.com/go-viper/mapstructure/v2
    constraint: v2.6.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/strfmt/@v/v0.29.0.mod
    basis: declared
  - target: go/github.com/google/uuid
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/strfmt/@v/v0.29.0.mod
    basis: declared
  - target: go/github.com/oklog/ulid/v2
    constraint: v2.1.2
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/strfmt/@v/v0.29.0.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.65.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/strfmt/@v/v0.29.0.mod
    basis: declared
    relationship: context
    scope: The host validator converts domain names to ASCII with IDNA.
  - target: go/golang.org/x/text
    constraint: v0.45.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/strfmt/@v/v0.29.0.mod
    basis: declared
    relationship: context
    scope: The currency validator parses ISO currency codes.
---

String format types and validation; pure computation.
