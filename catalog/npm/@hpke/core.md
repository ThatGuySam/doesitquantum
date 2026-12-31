---
schema_version: 3
description: A Hybrid Public Key Encryption (HPKE) core module for various JavaScript runtimes.
description_source: https://registry.npmjs.org/@hpke%2Fcore/latest
latest_known_version: 1.11.0
latest_known_version_source: https://registry.npmjs.org/%40hpke%2Fcore/latest
latest_known_version_checked: 2026-12-31
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/@hpke/core
id: "@hpke/core"
name: "@hpke/core"
kind: "package"
ecosystem: "npm"
vendor: "dajiaji"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  requires: [api-call, preview]
  since_version: null
  algorithm: "ML-KEM and X-Wing"
  note: "Install the ML-KEM or X-Wing extension and select Base or PSK mode. Version 1.10.1 rejects Auth and AuthPSK for these KEMs."
  sources:
    - url: "https://raw.githubusercontent.com/dajiaji/hpke-js/main/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "@hpke/hybridkem-x-wing"
    - url: "https://raw.githubusercontent.com/dajiaji/hpke-js/a5720a2a0b7b2eee081cf14683262c2d4d8b949d/packages/core/README.md"
      title: "HPKE core 1.10.1 mode restrictions"
      published: null
      accessed: "2026-12-25"
      quote: "ML-KEM, X-Wing\nand X25519-Kyber768 support only Base and PSK modes"
    - url: "https://raw.githubusercontent.com/dajiaji/hpke-js/a5720a2a0b7b2eee081cf14683262c2d4d8b949d/packages/ml-kem/README.md"
      title: "HPKE core with the ML-KEM extension"
      published: null
      accessed: "2026-12-28"
      quote: "kem: new MlKem768(),"
    - url: "https://raw.githubusercontent.com/dajiaji/hpke-js/a5720a2a0b7b2eee081cf14683262c2d4d8b949d/README.md"
      title: "HPKE experimental extensions"
      published: null
      accessed: "2026-12-28"
      quote: "**EXPERIMENTAL AND NOT STANDARDIZED**<br/>The HPKE module extension for [ML-KEM]"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://registry.npmjs.org/@hpke%2Fcore/latest"
      title: "npm publisher metadata for @hpke/core"
      published: null
      accessed: "2026-12-03"
      quote: "A Hybrid Public Key Encryption (HPKE) core module for various JavaScript runtimes"
summary: "Use a compatible HPKE extension to select a post-quantum KEM."
last_verified: "2026-12-25"
confidence: "primary"
headline_scope: kem
scope_sources:
  - url: https://raw.githubusercontent.com/dajiaji/hpke-js/main/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: '@hpke/hybridkem-x-wing'
    id: key-exchange-1
  - url: https://registry.npmjs.org/@hpke%2Fcore/latest
    title: npm publisher metadata for @hpke/core
    published: null
    accessed: '2026-12-03'
    quote: A Hybrid Public Key Encryption (HPKE) core module for various JavaScript runtimes
    id: signatures-1
  - id: implementation
    url: https://raw.githubusercontent.com/dajiaji/hpke-js/a5720a2a0b7b2eee081cf14683262c2d4d8b949d/packages/core/README.md
    title: HPKE core 1.10.1 mode restrictions
    published: null
    accessed: '2026-12-25'
    quote: "ML-KEM, X-Wing\nand X25519-Kyber768 support only Base and PSK modes"
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/dajiaji/hpke-js/a5720a2a0b7b2eee081cf14683262c2d4d8b949d/packages/ml-kem/README.md"
    title: "HPKE core with the ML-KEM extension"
    published: null
    accessed: "2026-12-28"
    quote: "kem: new MlKem768(),"
  - id: "key-exchange-setup-2"
    url: "https://raw.githubusercontent.com/dajiaji/hpke-js/a5720a2a0b7b2eee081cf14683262c2d4d8b949d/README.md"
    title: "HPKE experimental extensions"
    published: null
    accessed: "2026-12-28"
    quote: "**EXPERIMENTAL AND NOT STANDARDIZED**<br/>The HPKE module extension for [ML-KEM]"
scopes:
  - id: kem
    label: HPKE key establishment API
    operation: kem
    plane: data
    applies_when: Use a compatible HPKE extension to select a post-quantum KEM.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - implementation
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: Install the ML-KEM or X-Wing extension and select Base or PSK mode. Version 1.10.1 rejects Auth and AuthPSK for these KEMs.
        basis: primary
        since_version: null
        algorithm: ML-KEM and X-Wing
        source_refs:
          - implementation
          - key-exchange-1
          - key-exchange-setup
          - key-exchange-setup-2
      - role: local
        capability: signatures
        status: not-applicable
        note: Use a compatible HPKE extension to select a post-quantum KEM.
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
  - target: npm/@hpke/common
    constraint: ^1.13.0
    usage: runtime
    source: https://registry.npmjs.org/%40hpke%2Fcore/1.10.1
    basis: declared
---

Use a compatible HPKE extension to select a post-quantum KEM.
