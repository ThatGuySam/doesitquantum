---
schema_version: 3
description: RSA library for Node.js and browsers.
description_source: https://registry.npmjs.org/node-rsa/latest
latest_known_version: 2.1.0
latest_known_version_source: https://registry.npmjs.org/node-rsa/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/node-rsa
id: "node-rsa"
name: "node-rsa"
kind: "package"
ecosystem: "npm"
vendor: "rzcoder"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "RSA-only public-key encryption."
  sources:
    - url: "https://raw.githubusercontent.com/rzcoder/node-rsa/master/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "encryptionScheme"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "RSA-only signature schemes."
  sources:
    - url: "https://raw.githubusercontent.com/rzcoder/node-rsa/master/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "scheme used for `sign` / `verify`"
summary: "The node-rsa library uses RSA for public-key encryption, signing and verification."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://raw.githubusercontent.com/rzcoder/node-rsa/master/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: encryptionScheme
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/rzcoder/node-rsa/master/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: scheme used for `sign` / `verify`
    id: signatures-1
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: The application selects a node-rsa encryption or signature scheme.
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
        note: RSA-only public-key encryption.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: RSA-only signature schemes.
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
  - target: npm/@noble/hashes
    constraint: ^2.2.0
    usage: runtime
    source: https://registry.npmjs.org/node-rsa/2.1.0
    basis: declared
---

The node-rsa library uses RSA for public-key encryption, signing and verification.
