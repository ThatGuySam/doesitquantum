---
schema_version: 3
description: This legacy HPKE extension pairs X25519 with draft Kyber768.
description_source: https://raw.githubusercontent.com/dajiaji/hpke-js/a0fd0b9621486df149d35bb322b28771b78ae5ce/packages/hybridkem-x25519-kyber768/README.md
latest_known_version: 1.7.1
latest_known_version_source: https://registry.npmjs.org/%40hpke%2Fhybridkem-x25519-kyber768/latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The package exposes a public-key encapsulation API.
  phase: runtime
aliases: []
registry: npm/@hpke/hybridkem-x25519-kyber768
id: "@hpke/hybridkem-x25519-kyber768"
name: "@hpke/hybridkem-x25519-kyber768"
kind: package
ecosystem: npm
vendor: dajiaji
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: pq-opt-in
  since_version: 1.2.0
  algorithm: X25519Kyber768Draft00
  note: Explicitly selecting HybridkemX25519Kyber768 uses the deprecated draft algorithm. It predates the final ML-KEM format.
  sources:
    - url: https://raw.githubusercontent.com/dajiaji/hpke-js/a0fd0b9621486df149d35bb322b28771b78ae5ce/packages/hybridkem-x25519-kyber768/README.md
      title: "@hpke/hybridkem-x25519-kyber768 1.7.1 API example"
      published: 2026-11-08
      accessed: 2026-12-28
      quote: "kem: new HybridkemX25519Kyber768(),"
    - url: https://registry.npmjs.org/%40hpke%2Fhybridkem-x25519-kyber768/1.2.0
      title: "@hpke/hybridkem-x25519-kyber768 1.2.0 publisher description"
      published: 2023-08-19
      accessed: 2026-12-29
      quote: A Hybrid Public Key Encryption (HPKE) module extension for a hybrid post-quantum KEM, X25519Kyber768Draft00
    - url: https://raw.githubusercontent.com/dajiaji/hpke-js/a0fd0b9621486df149d35bb322b28771b78ae5ce/packages/hybridkem-x25519-kyber768/README.md
      title: "@hpke/hybridkem-x25519-kyber768 1.7.1 experimental status"
      published: 2026-11-08
      accessed: 2026-12-28
      quote: Note that this module has already been DEPRECATED.
    - url: https://raw.githubusercontent.com/dajiaji/hpke-js/a0fd0b9621486df149d35bb322b28771b78ae5ce/packages/hybridkem-x25519-kyber768/README.md
      title: "@hpke/hybridkem-x25519-kyber768 1.7.1 usage notes"
      published: 2026-11-08
      accessed: 2026-12-28
      quote: X25519Kyber768Draft00 hybrid post-quantum KEM for HPKE
  requires:
    - api-call
    - preview
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: This API performs key establishment. It has no signing operation.
  sources:
    - url: https://registry.npmjs.org/%40hpke%2Fhybridkem-x25519-kyber768/1.7.1
      title: "@hpke/hybridkem-x25519-kyber768 1.7.1 package description"
      published: 2026-11-08
      accessed: 2026-12-29
      quote: A Hybrid Public Key Encryption (HPKE) module extension for a hybrid post-quantum KEM, X25519Kyber768Draft00
summary: This deprecated extension uses the X25519Kyber768Draft00 wire format. Check peer support before reading historical deployments.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: npm/@hpke/common
    constraint: ^1.13.0
    usage: runtime
    source: https://registry.npmjs.org/%40hpke%2Fhybridkem-x25519-kyber768/1.7.1
    basis: declared
  - target: npm/@hpke/core
    constraint: ^1.10.1
    usage: runtime
    source: https://registry.npmjs.org/%40hpke%2Fhybridkem-x25519-kyber768/1.7.1
    basis: declared
headline_scope: kem
scope_sources:
  - id: key-exchange-1
    url: https://raw.githubusercontent.com/dajiaji/hpke-js/a0fd0b9621486df149d35bb322b28771b78ae5ce/packages/hybridkem-x25519-kyber768/README.md
    title: "@hpke/hybridkem-x25519-kyber768 1.7.1 API example"
    published: 2026-11-08
    accessed: 2026-12-28
    quote: "kem: new HybridkemX25519Kyber768(),"
  - id: key-exchange-2
    url: https://registry.npmjs.org/%40hpke%2Fhybridkem-x25519-kyber768/1.2.0
    title: "@hpke/hybridkem-x25519-kyber768 1.2.0 publisher description"
    published: 2023-08-19
    accessed: 2026-12-29
    quote: A Hybrid Public Key Encryption (HPKE) module extension for a hybrid post-quantum KEM, X25519Kyber768Draft00
  - id: key-exchange-3
    url: https://raw.githubusercontent.com/dajiaji/hpke-js/a0fd0b9621486df149d35bb322b28771b78ae5ce/packages/hybridkem-x25519-kyber768/README.md
    title: "@hpke/hybridkem-x25519-kyber768 1.7.1 experimental status"
    published: 2026-11-08
    accessed: 2026-12-28
    quote: Note that this module has already been DEPRECATED.
  - id: key-exchange-4
    url: https://raw.githubusercontent.com/dajiaji/hpke-js/a0fd0b9621486df149d35bb322b28771b78ae5ce/packages/hybridkem-x25519-kyber768/README.md
    title: "@hpke/hybridkem-x25519-kyber768 1.7.1 usage notes"
    published: 2026-11-08
    accessed: 2026-12-28
    quote: X25519Kyber768Draft00 hybrid post-quantum KEM for HPKE
  - id: signatures-5
    url: https://registry.npmjs.org/%40hpke%2Fhybridkem-x25519-kyber768/1.7.1
    title: "@hpke/hybridkem-x25519-kyber768 1.7.1 package description"
    published: 2026-11-08
    accessed: 2026-12-29
    quote: A Hybrid Public Key Encryption (HPKE) module extension for a hybrid post-quantum KEM, X25519Kyber768Draft00
scopes:
  - id: kem
    label: Key encapsulation API
    operation: kem
    plane: data
    applies_when: Explicitly selecting HybridkemX25519Kyber768 uses the deprecated draft algorithm. It predates the final ML-KEM format.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
      - signatures-5
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: Explicitly selecting HybridkemX25519Kyber768 uses the deprecated draft algorithm. It predates the final ML-KEM format.
        basis: primary
        since_version: 1.2.0
        algorithm: X25519Kyber768Draft00
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
      - role: local
        capability: signatures
        status: not-applicable
        note: This API performs key establishment. It has no signing operation.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-5
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

This deprecated extension uses the X25519Kyber768Draft00 wire format. Check peer support before reading historical deployments.
