---
schema_version: 3
description: The Cloudflare Go library lets Go applications call the Cloudflare API.
description_source: https://github.com/cloudflare/cloudflare-go
latest_known_version: v7.16.0
latest_known_version_source: https://api.github.com/repos/cloudflare/cloudflare-go/releases/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "cloudflare-sdk-go"
name: "Cloudflare Go SDK default HTTP transport"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "Earlier catalog scope and release details include Go 1.24."
  sources:
    - url: "https://go.dev/doc/go1.24"
      title: "Go 1.24 Release Notes - The Go Programming Language"
      published: null
      accessed: "2026-12-03"
      quote: "X25519MLKEM768 key exchange mechanism is now supported and is enabled by default when Config.CurvePreferences is nil."
    - url: "https://raw.githubusercontent.com/cloudflare/cloudflare-go/main/internal/requestconfig/requestconfig.go"
      title: "Cloudflare Go SDK default HTTP client"
      published: null
      accessed: "2026-12-03"
      quote: "HTTPClient: http.DefaultClient,"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Keep the Go SDK default HTTP client and use a Go runtime with hybrid TLS enabled."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://go.dev/doc/go1.24"
docs_title: "Go 1.24 Release Notes - The Go Programming Language"
how_to_check: "Keep the Go SDK default HTTP client and use a Go runtime with hybrid TLS enabled."
effective: "Go 1.24"
headline_scope: tls
scope_sources:
  - url: https://go.dev/doc/go1.24
    title: Go 1.24 Release Notes - The Go Programming Language
    published: null
    accessed: '2026-12-03'
    quote: X25519MLKEM768 key exchange mechanism is now supported and is enabled by default when Config.CurvePreferences is nil.
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/cloudflare/cloudflare-go/main/internal/requestconfig/requestconfig.go
    title: Cloudflare Go SDK default HTTP client
    published: null
    accessed: '2026-12-03'
    quote: 'HTTPClient: http.DefaultClient,'
    id: key-exchange-2
scopes:
  - id: tls
    label: Go SDK outbound HTTPS
    operation: tls
    plane: data
    applies_when: The default Go SDK HTTP client on Go 1.24 or later with the default curve preferences and a compatible endpoint.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: The default Go SDK HTTP client on Go 1.24 or later with the default curve preferences and a compatible endpoint.
        basis: primary
        since_version: Go 1.24
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: go
        target: runtime/go
        version_constraint: Go 1.24 or later
        applies_when: The default Go SDK HTTP client on Go 1.24 or later with the default curve preferences and a compatible endpoint.
        feature: Go net/http and crypto/tls key exchange
        source_refs:
          - key-exchange-1
          - key-exchange-2
        selection: selected
        evaluation:
          status: unresolved
          note: The default HTTP client uses Go TLS. Custom clients can select other settings.
---

Keep the Go SDK default HTTP client and use a Go runtime with hybrid TLS enabled.
