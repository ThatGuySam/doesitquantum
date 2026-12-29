---
schema_version: 3
description: This library implements draft -06 of Oblivious DoH.
description_source: https://pkg.go.dev/github.com/cloudflare/odoh-go
latest_known_version: v1.0.0
latest_known_version_source: https://proxy.golang.org/github.com/cloudflare/odoh-go/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: go/github.com/cloudflare/odoh-go
id: "github.com/cloudflare/odoh-go"
name: "github.com/cloudflare/odoh-go"
kind: "package"
ecosystem: "go"
vendor: "cloudflare"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: "DHKEM(X25519)"
  note: "The v1.0.0 Oblivious DoH default HPKE suite uses classical X25519. This rating is for the package's default ODoH encryption."
  sources:
    - url: "https://raw.githubusercontent.com/cloudflare/odoh-go/v1.0.0/odoh.go"
      title: "ODoH Go 1.0.0 default HPKE suite"
      published: null
      accessed: "2026-12-03"
      quote: "ODOH_DEFAULT_KEMID hpke.KEMID = hpke.DHKEM_X25519"
    - url: "https://raw.githubusercontent.com/cloudflare/odoh-go/v1.0.0/odoh.go"
      title: "ODoH Go 1.0.0 default key construction"
      published: null
      accessed: "2026-12-03"
      quote: "return CreateKeyPairFromSeed(ODOH_DEFAULT_KEMID, ODOH_DEFAULT_KDFID, ODOH_DEFAULT_AEADID, seed)"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/cloudflare/odoh-go"
      title: "cloudflare/odoh-go repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Oblivious DoH library in Go"
summary: "Cloudflare’s odoh-go v1.0.0 uses classical X25519 in the default HPKE suite for Oblivious DNS over HTTPS messages."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: kem
scope_sources:
  - url: https://raw.githubusercontent.com/cloudflare/odoh-go/v1.0.0/odoh.go
    title: ODoH Go 1.0.0 default HPKE suite
    published: null
    accessed: '2026-12-03'
    quote: ODOH_DEFAULT_KEMID hpke.KEMID = hpke.DHKEM_X25519
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/cloudflare/odoh-go/v1.0.0/odoh.go
    title: ODoH Go 1.0.0 default key construction
    published: null
    accessed: '2026-12-03'
    quote: return CreateKeyPairFromSeed(ODOH_DEFAULT_KEMID, ODOH_DEFAULT_KDFID, ODOH_DEFAULT_AEADID, seed)
    id: key-exchange-2
  - url: https://github.com/cloudflare/odoh-go
    title: cloudflare/odoh-go repository description
    published: null
    accessed: '2026-12-03'
    quote: Oblivious DoH library in Go
    id: signatures-1
scopes:
  - id: kem
    label: Oblivious DoH message encryption
    operation: kem
    plane: data
    applies_when: The application uses the default HPKE suite in odoh-go to encrypt an Oblivious DNS message.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: The v1.0.0 Oblivious DoH default HPKE suite uses classical X25519. This rating is for the package's default ODoH encryption.
        basis: primary
        since_version: null
        algorithm: DHKEM(X25519)
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: local
        capability: signatures
        status: not-applicable
        note: The HPKE encryption step does not sign DNS messages.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: go/github.com/cisco/go-hpke
    constraint: v0.0.0-20210215210317-01c430f1f302
    usage: runtime
    source: https://proxy.golang.org/github.com/cloudflare/odoh-go/@v/v1.0.0.mod
    basis: declared
---

Cloudflare’s odoh-go v1.0.0 uses classical X25519 in the default HPKE suite for Oblivious DNS over HTTPS messages.
