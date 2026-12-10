---
schema_version: 3
description: Caddy is a web server and reverse proxy that manages HTTPS certificates.
description_source: https://github.com/caddyserver/caddy
latest_known_version: v2.11.9
latest_known_version_source: https://api.github.com/repos/caddyserver/caddy/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "caddy"
name: "Caddy"
kind: "server"
ecosystem: "server"
vendor: "Caddy Project"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "2.10.0"
  algorithm: "X25519MLKEM768"
  note: "inherits from: go-crypto-tls >= 1.24 for the standardized hybrid."
  sources:
    - url: "https://api.github.com/repos/caddyserver/caddy/releases/tags/v2.10.0"
      title: "api.github.com/repos/caddyserver/caddy/releases/tags/v2.10.0"
      published: "2025-04-18"
      accessed: "2026-12-03"
      quote: "Caddy now supports the standardized `x25519mlkem768` cryptographic group by default."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Go 1.27 supports TLS ML-DSA; evidence for bundled Caddy certificates is separate."
  sources: []
summary: "Use the stock curve list and check the Go version in custom Caddy builds."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "github.com/caddyserver"
statements:
  - url: "https://github.com/caddyserver/caddy/releases/tag/v2.10.0"
    title: "Caddy 2.10.0 release notes"
    published: "2025-04-18"
    accessed: "2026-12-03"
    quote: "Caddy now supports the standardized x25519mlkem768 cryptographic group by default."
    publisher: "Caddy"
    kind: "release-notes"
headline_scope: tls
scope_sources:
  - url: https://api.github.com/repos/caddyserver/caddy/releases/tags/v2.10.0
    title: api.github.com/repos/caddyserver/caddy/releases/tags/v2.10.0
    published: '2025-04-18'
    accessed: '2026-12-03'
    quote: Caddy now supports the standardized `x25519mlkem768` cryptographic group by default.
    id: key-exchange-1
  - id: caddy-go
    url: https://raw.githubusercontent.com/caddyserver/caddy/v2.10.0/go.mod
    title: Caddy v2.10.0 Go manifest
    quote: go 1.24
    published: null
    accessed: '2026-12-03'
  - id: go-default
    url: https://go.dev/doc/go1.24#crypto/tls
    title: Go 1.24 crypto/tls release notes
    quote: is now supported and is enabled by default when
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: Caddy stock HTTPS listener
    operation: tls
    plane: data
    applies_when: Stock Caddy 2.10.0 or later with default TLS groups and a compatible client.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - caddy-go
      - go-default
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        note: 'inherits from: go-crypto-tls >= 1.24 for the standardized hybrid.'
        basis: primary
        since_version: 2.10.0
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange:
        status: complete
        note: Go’s TLS implementation provides the default hybrid group for this stock build.
        source_refs:
          - caddy-go
          - go-default
          - key-exchange-1
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: server
        capability: key_exchange
        group: go
        target: runtime/go
        version_constraint: Go 1.24 for Caddy 2.10.0
        applies_when: Stock Caddy 2.10.0 or later with default TLS groups and a compatible client.
        feature: TLS group implementation
        source_refs:
          - caddy-go
          - go-default
          - key-exchange-1
        selection: selected
        evaluation:
          status: met
          note: The tagged build requires Go 1.24 and Caddy documents the group default.
          bound_version: Go 1.24 for the Caddy 2.10.0 build
          source_refs:
            - caddy-go
            - go-default
            - key-exchange-1
---

Use the stock curve list and check the Go version in custom Caddy builds.

## Official statements

- [Caddy 2.10.0 release notes](<https://github.com/caddyserver/caddy/releases/tag/v2.10.0>) · 2025-04-18
