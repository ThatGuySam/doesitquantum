---
schema_version: 3
description: This hpke-js extension implements Diffie-Hellman key encapsulation with X25519.
description_source: https://raw.githubusercontent.com/dajiaji/hpke-js/e4dc71bfd3c13d285ff673d15975c143b5b9c7b5/packages/dhkem-x25519/README.md
latest_known_version: 1.8.1
latest_known_version_source: https://registry.npmjs.org/%40hpke%2Fdhkem-x25519/latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The package exposes a public-key encapsulation API.
  phase: runtime
aliases: []
registry: npm/@hpke/dhkem-x25519
id: "@hpke/dhkem-x25519"
name: "@hpke/dhkem-x25519"
kind: package
ecosystem: npm
vendor: dajiaji
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  since_version: null
  algorithm: X25519
  note: The DhkemX25519HkdfSha256 suite uses X25519 with HKDF-SHA256.
  sources:
    - url: https://raw.githubusercontent.com/dajiaji/hpke-js/e4dc71bfd3c13d285ff673d15975c143b5b9c7b5/packages/dhkem-x25519/README.md
      title: "@hpke/dhkem-x25519 1.8.1 API example"
      published: 2026-11-08
      accessed: 2026-12-28
      quote: "kem: new DhkemX25519HkdfSha256(),"
    - url: https://registry.npmjs.org/%40hpke%2Fdhkem-x25519/0.22.2
      title: "@hpke/dhkem-x25519 0.22.2 publisher description"
      published: 2023-07-30
      accessed: 2026-12-29
      quote: A Hybrid Public Key Encryption (HPKE) module extension for X25519
    - url: https://raw.githubusercontent.com/dajiaji/hpke-js/e4dc71bfd3c13d285ff673d15975c143b5b9c7b5/packages/dhkem-x25519/README.md
      title: "@hpke/dhkem-x25519 1.8.1 usage notes"
      published: 2026-11-08
      accessed: 2026-12-28
      quote: module extension for DH-KEM with X25519
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: This API performs key establishment. It has no signing operation.
  sources:
    - url: https://registry.npmjs.org/%40hpke%2Fdhkem-x25519/1.8.1
      title: "@hpke/dhkem-x25519 1.8.1 package description"
      published: 2026-11-08
      accessed: 2026-12-29
      quote: A Hybrid Public Key Encryption (HPKE) module extension for X25519
summary: This extension selects classical X25519. Other HPKE cipher suites use different key encapsulation mechanisms.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: npm/@hpke/common
    constraint: ^1.13.0
    usage: runtime
    source: https://registry.npmjs.org/%40hpke%2Fdhkem-x25519/1.8.1
    basis: declared
headline_scope: kem
scope_sources:
  - id: key-exchange-1
    url: https://raw.githubusercontent.com/dajiaji/hpke-js/e4dc71bfd3c13d285ff673d15975c143b5b9c7b5/packages/dhkem-x25519/README.md
    title: "@hpke/dhkem-x25519 1.8.1 API example"
    published: 2026-11-08
    accessed: 2026-12-28
    quote: "kem: new DhkemX25519HkdfSha256(),"
  - id: key-exchange-2
    url: https://registry.npmjs.org/%40hpke%2Fdhkem-x25519/0.22.2
    title: "@hpke/dhkem-x25519 0.22.2 publisher description"
    published: 2023-07-30
    accessed: 2026-12-29
    quote: A Hybrid Public Key Encryption (HPKE) module extension for X25519
  - id: key-exchange-3
    url: https://raw.githubusercontent.com/dajiaji/hpke-js/e4dc71bfd3c13d285ff673d15975c143b5b9c7b5/packages/dhkem-x25519/README.md
    title: "@hpke/dhkem-x25519 1.8.1 usage notes"
    published: 2026-11-08
    accessed: 2026-12-28
    quote: module extension for DH-KEM with X25519
  - id: signatures-4
    url: https://registry.npmjs.org/%40hpke%2Fdhkem-x25519/1.8.1
    title: "@hpke/dhkem-x25519 1.8.1 package description"
    published: 2026-11-08
    accessed: 2026-12-29
    quote: A Hybrid Public Key Encryption (HPKE) module extension for X25519
scopes:
  - id: kem
    label: Key encapsulation API
    operation: kem
    plane: data
    applies_when: The DhkemX25519HkdfSha256 suite uses X25519 with HKDF-SHA256.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - signatures-4
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: The DhkemX25519HkdfSha256 suite uses X25519 with HKDF-SHA256.
        basis: primary
        since_version: null
        algorithm: X25519
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
      - role: local
        capability: signatures
        status: not-applicable
        note: This API performs key establishment. It has no signing operation.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-4
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

This extension selects classical X25519. Other HPKE cipher suites use different key encapsulation mechanisms.
