---
schema_version: 3
description: Package oauth2 provides support for making OAuth2 authorized and authenticated HTTP requests, as specified in RFC 6749.
description_source: https://pkg.go.dev/golang.org/x/oauth2
latest_known_version: v0.38.0
latest_known_version_source: https://proxy.golang.org/golang.org/x/oauth2/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: go/golang.org/x/oauth2
id: "golang.org/x/oauth2"
name: "golang.org/x/oauth2"
kind: "package"
ecosystem: "go"
vendor: "Go project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: pq-default
  since_version: null
  algorithm: X25519MLKEM768
  note: v0.38.0 requires Go 1.26. By default, HTTPS token requests use Go's http.DefaultClient and offer X25519MLKEM768 to compatible peers. A caller can supply a different HTTP client.
  sources:
    - id: search-20261210-key-exchange-1
      url: https://raw.githubusercontent.com/golang/oauth2/v0.38.0/internal/transport.go
      title: raw.githubusercontent.com · internal/transport.go
      published: null
      accessed: 2026-12-11
      quote: return http.DefaultClient
    - id: search-20261210-key-exchange-2
      url: https://proxy.golang.org/golang.org/x/oauth2/@v/v0.38.0.mod
      title: proxy.golang.org · @v/v0.38.0.mod
      published: null
      accessed: 2026-12-11
      quote: go 1.26.0
    - id: search-20261210-key-exchange-3
      url: https://go.dev/doc/go1.24
      title: go.dev · doc/go1.24
      published: null
      accessed: 2026-12-11
      quote: X25519MLKEM768 key exchange mechanism is now supported and is enabled by default
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The JWT assertion path uses classical RSA SHA-256."
  sources:
    - url: "https://raw.githubusercontent.com/golang/oauth2/master/jwt/jwt.go"
      title: "raw.githubusercontent.com · jwt.go"
      published: null
      accessed: "2026-12-03"
      quote: "RS256"
summary: v0.38.0 requires Go 1.26. By default, HTTPS token requests use Go's http.DefaultClient and offer X25519MLKEM768 to compatible peers. A caller can supply a different HTTP client.
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: direct-https
scope_sources:
  - url: https://github.com/golang/oauth2/blob/0f01e8215572819016fac21b005f5f32ba407798/README.md
    title: golang/oauth2 README.md
    published: null
    accessed: '2026-12-03'
    quote: oauth2 package contains a client implementation for OAuth 2.0 spec.
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/golang/oauth2/master/jwt/jwt.go
    title: raw.githubusercontent.com · jwt.go
    published: null
    accessed: '2026-12-03'
    quote: RS256
    id: signatures-1
scopes:
  - id: token-signing
    label: Local OAuth token signing
    operation: token-signing
    plane: data
    applies_when: The JWT assertion path uses classical RSA SHA-256.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: The JWT assertion path uses classical RSA SHA-256.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: direct-https
    label: OAuth 2.0 token requests over HTTPS
    operation: tls
    plane: data
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - search-20261210-key-exchange-1
      - search-20261210-key-exchange-2
      - search-20261210-key-exchange-3
    applies_when: v0.38.0 requires Go 1.26. By default, HTTPS token requests use Go's http.DefaultClient and offer X25519MLKEM768 to compatible peers. A caller can supply a different HTTP client.
    claims:
      - role: client
        capability: key_exchange
        from_capability: key_exchange
        source_refs:
          - search-20261210-key-exchange-1
          - search-20261210-key-exchange-2
          - search-20261210-key-exchange-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: go/cloud.google.com/go/compute/metadata
    constraint: v0.3.0
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/oauth2/@v/v0.38.0.mod
    basis: declared
---

v0.38.0 requires Go 1.26. By default, HTTPS token requests use Go's http.DefaultClient and offer X25519MLKEM768 to compatible peers. A caller can supply a different HTTP client.
