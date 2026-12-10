---
schema_version: 3
description: npm is a registry for JavaScript packages.
description_source: https://docs.npmjs.com/cli/v11/using-npm/registry/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "npm"
name: "npm public registry TLS and registry package signatures"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "GitHub"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: "npm documents the public registry URL but no TLS group. Observation 2026-12-09 (OpenSSL 3.6.5 s_client, -groups X25519MLKEM768:X25519): registry.npmjs.org Negotiated TLS1.3 group: X25519MLKEM768, Peer signature type: ecdsa_secp256r1_sha256, issuer Google Trust Services WE1. With -groups X25519 it negotiated X25519 (classical fallback). No first-party statement yet, so status stays unknown."
  sources:
    - url: https://docs.npmjs.com/cli/v11/using-npm/registry/
      title: npm registry documentation
      published: null
      accessed: 2026-12-03
      quote: npm is configured to use the npm public registry at https://registry.npmjs.org by default.
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "ECDSA P-256"
  note: "npm publicly documents ECDSA P-256 for registry package signatures. This scope is package signing."
  sources:
    - url: "https://docs.npmjs.com/about-registry-signatures/"
      title: "About ECDSA registry signatures"
      published: null
      accessed: "2026-12-03"
      quote: "only ecdsa-sha2-nistp256 is currently supported by the npm CLI"
summary: "npm documents classical ECDSA package signatures. The registry HTTPS key exchange remains unknown."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
check:
  - kind: "tls"
    host: "registry.npmjs.org"
    port: 443
docs_url: "https://docs.npmjs.com/cli/v11/using-npm/registry/"
docs_title: "npm registry documentation"
headline_scope: package-signing
scope_sources:
  - url: https://docs.npmjs.com/cli/v11/using-npm/registry/
    title: npm registry documentation
    published: null
    accessed: '2026-12-03'
    quote: npm is configured to use the npm public registry at https://registry.npmjs.org by default.
    id: key-exchange-1
  - url: https://docs.npmjs.com/about-registry-signatures/
    title: About ECDSA registry signatures
    published: null
    accessed: '2026-12-03'
    quote: only ecdsa-sha2-nistp256 is currently supported by the npm CLI
    id: signatures-1
scopes:
  - id: package-signing
    label: npm registry package signatures
    operation: package-signing
    plane: update
    applies_when: npm documents classical ECDSA package signatures. The registry HTTPS key exchange remains unknown.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: server
        capability: signatures
        status: not-pq
        note: npm publicly documents ECDSA P-256 for registry package signatures. This scope is package signing.
        basis: primary
        since_version: null
        algorithm: ECDSA P-256
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: registry-https
    label: npm public registry HTTPS
    operation: tls
    plane: data
    applies_when: npm documents classical ECDSA package signatures. The registry HTTPS key exchange remains unknown.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: unknown
        note: npm documents the public registry address without specifying TLS key exchange groups.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

npm documents classical ECDSA package signatures. The registry HTTPS key exchange remains unknown.
