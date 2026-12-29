---
schema_version: 3
description: The ML-KEM extension supplies key encapsulation for hpke-js.
description_source: https://raw.githubusercontent.com/dajiaji/hpke-js/895662abba5afd37e16dcc68f98abb9e3789c96e/packages/ml-kem/README.md
latest_known_version: 0.3.1
latest_known_version_source: https://registry.npmjs.org/%40hpke%2Fml-kem/latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The package exposes a public-key encapsulation API.
  phase: runtime
aliases: []
registry: npm/@hpke/ml-kem
id: "@hpke/ml-kem"
name: "@hpke/ml-kem"
kind: package
ecosystem: npm
vendor: dajiaji
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: pq-opt-in
  since_version: 0.1.0
  algorithm: ML-KEM
  note: Select MlKem512, MlKem768 or MlKem1024 when constructing the cipher suite. This extension supports Base and PSK modes.
  sources:
    - url: https://raw.githubusercontent.com/dajiaji/hpke-js/895662abba5afd37e16dcc68f98abb9e3789c96e/packages/ml-kem/README.md
      title: "@hpke/ml-kem 0.3.1 API example"
      published: 2026-11-08
      accessed: 2026-12-28
      quote: "kem: new MlKem768(),"
    - url: https://raw.githubusercontent.com/dajiaji/hpke-js/9fb6a65a87cae62059e693d5090ff6b44c3e3b98/packages/ml-kem/README.md
      title: "@hpke/ml-kem 0.1.0 usage"
      published: 2024-11-11
      accessed: 2026-12-28
      quote: "kem: new MlKem768(),"
    - url: https://raw.githubusercontent.com/dajiaji/hpke-js/895662abba5afd37e16dcc68f98abb9e3789c96e/packages/ml-kem/README.md
      title: "@hpke/ml-kem 0.3.1 usage notes"
      published: 2026-11-08
      accessed: 2026-12-28
      quote: |-
        ML-KEM, X-Wing
        and X25519-Kyber768 support only Base and PSK modes
    - url: https://raw.githubusercontent.com/dajiaji/hpke-js/a5720a2a0b7b2eee081cf14683262c2d4d8b949d/README.md
      title: hpke-js extension status
      published: null
      accessed: 2026-12-28
      quote: "**EXPERIMENTAL AND NOT STANDARDIZED**<br/>The HPKE module extension for [ML-KEM]"
  requires:
    - api-call
    - preview
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: This API performs key establishment. It has no signing operation.
  sources:
    - url: https://registry.npmjs.org/%40hpke%2Fml-kem/0.3.1
      title: "@hpke/ml-kem 0.3.1 package description"
      published: 2026-11-08
      accessed: 2026-12-29
      quote: A Hybrid Public Key Encryption (HPKE) module extension for ML-KEM.
summary: Choose ML-KEM in an HPKE Base or PSK cipher suite. The project labels this extension experimental.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: npm/@hpke/common
    constraint: ^1.13.0
    usage: runtime
    source: https://registry.npmjs.org/%40hpke%2Fml-kem/0.3.1
    basis: declared
  - target: npm/mlkem
    constraint: ^2.7.0
    usage: runtime
    source: https://registry.npmjs.org/%40hpke%2Fml-kem/0.3.1
    basis: declared
headline_scope: kem
scope_sources:
  - id: key-exchange-1
    url: https://raw.githubusercontent.com/dajiaji/hpke-js/895662abba5afd37e16dcc68f98abb9e3789c96e/packages/ml-kem/README.md
    title: "@hpke/ml-kem 0.3.1 API example"
    published: 2026-11-08
    accessed: 2026-12-28
    quote: "kem: new MlKem768(),"
  - id: key-exchange-2
    url: https://raw.githubusercontent.com/dajiaji/hpke-js/9fb6a65a87cae62059e693d5090ff6b44c3e3b98/packages/ml-kem/README.md
    title: "@hpke/ml-kem 0.1.0 usage"
    published: 2024-11-11
    accessed: 2026-12-28
    quote: "kem: new MlKem768(),"
  - id: key-exchange-3
    url: https://raw.githubusercontent.com/dajiaji/hpke-js/895662abba5afd37e16dcc68f98abb9e3789c96e/packages/ml-kem/README.md
    title: "@hpke/ml-kem 0.3.1 usage notes"
    published: 2026-11-08
    accessed: 2026-12-28
    quote: |-
      ML-KEM, X-Wing
      and X25519-Kyber768 support only Base and PSK modes
  - id: key-exchange-4
    url: https://raw.githubusercontent.com/dajiaji/hpke-js/a5720a2a0b7b2eee081cf14683262c2d4d8b949d/README.md
    title: hpke-js extension status
    published: null
    accessed: 2026-12-28
    quote: "**EXPERIMENTAL AND NOT STANDARDIZED**<br/>The HPKE module extension for [ML-KEM]"
  - id: signatures-5
    url: https://registry.npmjs.org/%40hpke%2Fml-kem/0.3.1
    title: "@hpke/ml-kem 0.3.1 package description"
    published: 2026-11-08
    accessed: 2026-12-29
    quote: A Hybrid Public Key Encryption (HPKE) module extension for ML-KEM.
scopes:
  - id: kem
    label: Key encapsulation API
    operation: kem
    plane: data
    applies_when: Select MlKem512, MlKem768 or MlKem1024 when constructing the cipher suite. This extension supports Base and PSK modes.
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
        note: Select MlKem512, MlKem768 or MlKem1024 when constructing the cipher suite. This extension supports Base and PSK modes.
        basis: primary
        since_version: 0.1.0
        algorithm: ML-KEM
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

Choose ML-KEM in an HPKE Base or PSK cipher suite. The project labels this extension experimental.
