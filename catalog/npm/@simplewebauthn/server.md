---
schema_version: 2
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
