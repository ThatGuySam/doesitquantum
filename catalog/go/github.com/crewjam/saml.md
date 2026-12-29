---
schema_version: 3
description: This Go package implements parts of the SAML standard for identity federation.
description_source: https://raw.githubusercontent.com/crewjam/saml/v0.6.5/README.md
latest_known_version: v0.6.5
latest_known_version_source: https://proxy.golang.org/github.com/crewjam/saml/@latest
latest_known_version_checked: 2026-12-24
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: go/github.com/crewjam/saml
id: "github.com/crewjam/saml"
name: "github.com/crewjam/saml"
kind: "package"
ecosystem: "go"
vendor: "crewjam"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The encrypted assertion path uses RSA-OAEP key transport."
  sources:
    - url: "https://raw.githubusercontent.com/crewjam/saml/main/service_provider.go"
      title: "raw.githubusercontent.com · service_provider.go"
      published: null
      accessed: "2026-12-03"
      quote: "RSA-OAEP-MGF1P with a SHA-1 digest"
signatures:
  status: not-pq
  since_version: null
  algorithm: RSA, ECDSA
  note: The v0.6.3 service provider's built-in XML signing path accepts RSA and ECDSA. Request signing requires a configured method and key, and custom signature verification is outside this result.
  sources:
    - id: search-20261210-signatures-1
      url: https://raw.githubusercontent.com/crewjam/saml/v0.6.3/service_provider.go
      title: raw.githubusercontent.com · v0.6.3/service_provider.go
      published: null
      accessed: 2026-12-11
      quote: If Key is *rsa.PrivateKey
    - id: search-20261210-signatures-2
      url: https://raw.githubusercontent.com/crewjam/saml/v0.6.3/service_provider.go
      title: raw.githubusercontent.com · v0.6.3/service_provider.go
      published: null
      accessed: 2026-12-11
      quote: If Key is *ecdsa.PrivateKey
    - id: search-20261210-signatures-3
      url: https://raw.githubusercontent.com/crewjam/saml/v0.6.3/service_provider.go
      title: raw.githubusercontent.com · v0.6.3/service_provider.go
      published: null
      accessed: 2026-12-11
      quote: invalid signing method %s
summary: crewjam/saml v0.6.3 uses classical RSA-OAEP for encrypted assertions and RSA or ECDSA for XML signatures.
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: file-encryption
scope_sources:
  - url: https://raw.githubusercontent.com/crewjam/saml/main/service_provider.go
    title: raw.githubusercontent.com · service_provider.go
    published: null
    accessed: '2026-12-03'
    quote: RSA-OAEP-MGF1P with a SHA-1 digest
    id: key-exchange-1
  - url: https://github.com/crewjam/saml
    title: crewjam/saml repository description
    published: null
    accessed: '2026-12-03'
    quote: SAML library for go
    id: signatures-1
scopes:
  - id: file-encryption
    label: SAML signing and assertion encryption
    operation: file-encryption
    plane: at-rest
    applies_when: crewjam/saml v0.6.3 uses classical RSA-OAEP for encrypted assertions and RSA or ECDSA for XML signatures.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: The encrypted assertion path uses RSA-OAEP key transport.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: The v0.6.3 service provider's built-in XML signing path accepts RSA and ECDSA. Request signing requires a configured method and key, and custom signature verification is outside this result.
        basis: primary
        since_version: null
        algorithm: RSA, ECDSA
        source_refs:
          - search-20261210-signatures-1
          - search-20261210-signatures-2
          - search-20261210-signatures-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: go/code.dny.dev/ssrf
    constraint: v0.3.0
    usage: runtime
    source: https://proxy.golang.org/github.com/crewjam/saml/@v/v0.6.5.mod
    basis: declared
  - target: go/github.com/beevik/etree
    constraint: v1.8.1
    usage: runtime
    source: https://proxy.golang.org/github.com/crewjam/saml/@v/v0.6.5.mod
    basis: declared
  - target: go/github.com/golang-jwt/jwt/v5
    constraint: v5.4.0
    usage: runtime
    source: https://proxy.golang.org/github.com/crewjam/saml/@v/v0.6.5.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/github.com/crewjam/saml/@v/v0.6.5.mod
    basis: declared
  - target: go/github.com/russellhaering/goxmldsig
    constraint: v1.6.1
    usage: runtime
    source: https://proxy.golang.org/github.com/crewjam/saml/@v/v0.6.5.mod
    basis: declared
  - target: go/golang.org/x/crypto
    constraint: v0.62.0
    usage: runtime
    source: https://proxy.golang.org/github.com/crewjam/saml/@v/v0.6.5.mod
    basis: declared
  - target: go/gotest.tools/v3
    constraint: v3.5.2
    usage: runtime
    source: https://proxy.golang.org/github.com/crewjam/saml/@v/v0.6.5.mod
    basis: declared
---

crewjam/saml v0.6.3 uses classical RSA-OAEP for encrypted assertions and RSA or ECDSA for XML signatures.
