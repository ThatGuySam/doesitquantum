---
schema_version: 3
description: SimpleWebAuthn for Servers.
description_source: https://registry.npmjs.org/@simplewebauthn%2Fserver/latest
latest_known_version: 14.2.0
latest_known_version_source: https://registry.npmjs.org/%40simplewebauthn%2Fserver/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/@simplewebauthn/server
dependencies:
  - target: npm/@hexagon/base64
    constraint: ^1.1.27
    usage: runtime
    source: https://registry.npmjs.org/%40simplewebauthn%2Fserver/14.2.0
    basis: declared
  - target: npm/@levischuck/tiny-cbor
    constraint: ^0.2.2
    usage: runtime
    source: https://registry.npmjs.org/%40simplewebauthn%2Fserver/14.2.0
    basis: declared
  - target: npm/@peculiar/asn1-android
    constraint: ^2.6.0
    usage: runtime
    source: https://registry.npmjs.org/%40simplewebauthn%2Fserver/14.2.0
    basis: declared
  - target: npm/@peculiar/asn1-ecc
    constraint: ^2.6.1
    usage: runtime
    source: https://registry.npmjs.org/%40simplewebauthn%2Fserver/14.2.0
    basis: declared
  - target: npm/@peculiar/asn1-rsa
    constraint: ^2.6.1
    usage: runtime
    source: https://registry.npmjs.org/%40simplewebauthn%2Fserver/14.2.0
    basis: declared
  - target: npm/@peculiar/asn1-schema
    constraint: ^2.6.0
    usage: runtime
    source: https://registry.npmjs.org/%40simplewebauthn%2Fserver/14.2.0
    basis: declared
  - target: npm/@peculiar/asn1-x509
    constraint: ^2.6.1
    usage: runtime
    source: https://registry.npmjs.org/%40simplewebauthn%2Fserver/14.2.0
    basis: declared
  - target: npm/@peculiar/asn1-x509-post-quantum
    constraint: ^2.9.4
    usage: runtime
    source: https://registry.npmjs.org/%40simplewebauthn%2Fserver/14.2.0
    basis: declared
  - target: npm/@peculiar/x509
    constraint: ^2.1.0
    usage: runtime
    source: https://registry.npmjs.org/%40simplewebauthn%2Fserver/14.2.0
    basis: declared
  - target: npm/reflect-metadata
    constraint: ^0.2.2
    usage: runtime
    source: https://registry.npmjs.org/%40simplewebauthn%2Fserver/14.2.0
    basis: declared
id: "@simplewebauthn/server"
name: "@simplewebauthn/server"
kind: "package"
ecosystem: "npm"
vendor: "MasterKale"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://registry.npmjs.org/@simplewebauthn%2Fserver/latest"
      title: "npm publisher metadata for @simplewebauthn/server"
      published: null
      accessed: "2026-12-03"
      quote: "SimpleWebAuthn for Servers"
signatures:
  status: "pq-default"
  since_version: "14.0.0"
  algorithm: "ML-DSA-44, ML-DSA-65 and ML-DSA-87"
  note: "Prefers ML-DSA-44 for registration in compatible runtimes when the authenticator supports it."
  sources:
    - url: "https://github.com/MasterKale/SimpleWebAuthn/releases/tag/v14.0.0"
      title: "MasterKale/SimpleWebAuthn v14.0.0 release notes"
      published: "2026-09-02"
      accessed: "2026-12-03"
      quote: "will include ML-DSA-44 as the most preferred public key algorithm during registration."
summary: "From 14.0.0, compatible registration paths prefer ML-DSA-44 when the authenticator supports it."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "github.com/masterkale"
statements:
  - url: "https://github.com/MasterKale/SimpleWebAuthn/releases/tag/v14.0.0"
    title: "SimpleWebAuthn 14.0.0 release notes"
    published: "2026-09-02"
    accessed: "2026-12-03"
    quote: "The PQC ML-DSA-44, ML-DSA-65, and ML-DSA-87 signature algorithms are now supported as passkey public key algorithms when the runtime supports them."
    publisher: "SimpleWebAuthn"
    kind: "release-notes"
headline_scope: webauthn
scope_sources:
  - url: https://registry.npmjs.org/@simplewebauthn%2Fserver/latest
    title: npm publisher metadata for @simplewebauthn/server
    published: null
    accessed: '2026-12-03'
    quote: SimpleWebAuthn for Servers
    id: key-exchange-1
  - url: https://github.com/MasterKale/SimpleWebAuthn/releases/tag/v14.0.0
    title: MasterKale/SimpleWebAuthn v14.0.0 release notes
    published: '2026-09-02'
    accessed: '2026-12-03'
    quote: will include ML-DSA-44 as the most preferred public key algorithm during registration.
    id: signatures-1
scopes:
  - id: webauthn
    label: WebAuthn relying-party registration
    operation: webauthn
    plane: data
    applies_when: From 14.0.0, compatible registration paths prefer ML-DSA-44 when the authenticator supports it.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: server
        capability: signatures
        status: pq-default
        note: Prefers ML-DSA-44 for registration in compatible runtimes when the authenticator supports it.
        basis: primary
        since_version: 14.0.0
        algorithm: ML-DSA-44, ML-DSA-65 and ML-DSA-87
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

From 14.0.0, compatible registration paths prefer ML-DSA-44 when the authenticator supports it.

## Official statements

- [SimpleWebAuthn 14.0.0 release notes](<https://github.com/MasterKale/SimpleWebAuthn/releases/tag/v14.0.0>) · 2026-09-02
