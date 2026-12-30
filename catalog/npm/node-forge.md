---
schema_version: 3
description: JavaScript implementations of network transports, cryptography, ciphers, PKI, message digests, and various utilities.
description_source: https://registry.npmjs.org/node-forge/latest
latest_known_version: 1.6.0
latest_known_version_source: https://registry.npmjs.org/node-forge/latest
latest_known_version_checked: 2026-12-29
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/node-forge
id: "node-forge"
name: "node-forge"
kind: "package"
ecosystem: "npm"
vendor: "digitalbazaar"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The documented public-key encryption APIs use RSA."
  sources:
    - url: "https://raw.githubusercontent.com/digitalbazaar/forge/main/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "encrypt data with a public key using RSAES PKCS#1 v1.5"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The documented public-key signing APIs use RSA and Ed25519."
  sources:
    - url: "https://raw.githubusercontent.com/digitalbazaar/forge/main/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "sign data with a private key"
summary: "The documented node-forge APIs use RSA for public-key encryption and RSA or Ed25519 for signatures."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://raw.githubusercontent.com/digitalbazaar/forge/main/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: encrypt data with a public key using RSAES PKCS#1 v1.5
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/digitalbazaar/forge/main/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: sign data with a private key
    id: signatures-1
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: The JavaScript application calls the node-forge public-key encryption or signing API.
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
        note: The documented public-key encryption APIs use RSA.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: The documented public-key signing APIs use RSA and Ed25519.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies: []
---

The documented node-forge APIs use RSA for public-key encryption and RSA or Ed25519 for signatures.
