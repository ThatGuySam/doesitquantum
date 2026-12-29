---
schema_version: 3
description: WebPQC combines ML-KEM with X25519 or elliptic-curve Diffie-Hellman for hybrid key encapsulation.
description_source: https://raw.githubusercontent.com/dajiaji/webpqc/f43484cdea5ccfbf082afdea017164142664fc6e/packages/hybridkem/README.md
latest_known_version: 0.2.0
latest_known_version_source: https://registry.npmjs.org/%40webpqc%2Fhybridkem/latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The package exposes a public-key encapsulation API.
  phase: runtime
aliases: []
registry: npm/@webpqc/hybridkem
id: "@webpqc/hybridkem"
name: "@webpqc/hybridkem"
kind: package
ecosystem: npm
vendor: dajiaji
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: pq-opt-in
  since_version: 0.0.1
  algorithm: MLKEM768-X25519, MLKEM768-P256, MLKEM1024-P384
  note: Choose the hybrid suite explicitly. The fallback uses caller-supplied functions for ML-KEM and the classical component.
  sources:
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/f43484cdea5ccfbf082afdea017164142664fc6e/packages/hybridkem/README.md
      title: "@webpqc/hybridkem 0.2.0 API example"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: const sender = await createMlKem768X25519Encapsulator(pkR);
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/1b30328a1de9b87500e9574f163c88f056ced04d/packages/hybridkem/README.md
      title: "@webpqc/hybridkem 0.0.1 usage"
      published: 2026-12-12
      accessed: 2026-12-28
      quote: MLKEM768-X25519
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/f43484cdea5ccfbf082afdea017164142664fc6e/packages/hybridkem/README.md
      title: "@webpqc/hybridkem 0.2.0 experimental status"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: This package is experimental and unaudited.
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/f43484cdea5ccfbf082afdea017164142664fc6e/packages/hybridkem/README.md
      title: "@webpqc/hybridkem 0.2.0 usage notes"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: MLKEM768-P256 and MLKEM1024-P384
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/f43484cdea5ccfbf082afdea017164142664fc6e/packages/hybridkem/README.md
      title: "@webpqc/hybridkem 0.2.0 usage notes"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: No bundled ML-KEM implementation.
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/f43484cdea5ccfbf082afdea017164142664fc6e/packages/hybridkem/README.md
      title: "@webpqc/hybridkem 0.2.0 usage notes"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: This example uses MLKEM768-X25519 (X-Wing)
  requires:
    - api-call
    - preview
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: This API performs key establishment. It has no signing operation.
  sources:
    - url: https://registry.npmjs.org/%40webpqc%2Fhybridkem/0.2.0
      title: "@webpqc/hybridkem 0.2.0 package description"
      published: 2026-12-26
      accessed: 2026-12-29
      quote: Post-quantum/traditional hybrid KEMs (MLKEM768-X25519 (X-Wing), MLKEM768-P256 and MLKEM1024-P384) written in TypeScript for various JavaScript runtimes
summary: Select a hybrid KEM such as X-Wing. Supply fallback functions where native support is missing. Draft formats may change.
last_verified: 2026-12-29
confidence: primary
dependencies: []
headline_scope: kem
scope_sources:
  - id: key-exchange-1
    url: https://raw.githubusercontent.com/dajiaji/webpqc/f43484cdea5ccfbf082afdea017164142664fc6e/packages/hybridkem/README.md
    title: "@webpqc/hybridkem 0.2.0 API example"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: const sender = await createMlKem768X25519Encapsulator(pkR);
  - id: key-exchange-2
    url: https://raw.githubusercontent.com/dajiaji/webpqc/1b30328a1de9b87500e9574f163c88f056ced04d/packages/hybridkem/README.md
    title: "@webpqc/hybridkem 0.0.1 usage"
    published: 2026-12-12
    accessed: 2026-12-28
    quote: MLKEM768-X25519
  - id: key-exchange-3
    url: https://raw.githubusercontent.com/dajiaji/webpqc/f43484cdea5ccfbf082afdea017164142664fc6e/packages/hybridkem/README.md
    title: "@webpqc/hybridkem 0.2.0 experimental status"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: This package is experimental and unaudited.
  - id: key-exchange-4
    url: https://raw.githubusercontent.com/dajiaji/webpqc/f43484cdea5ccfbf082afdea017164142664fc6e/packages/hybridkem/README.md
    title: "@webpqc/hybridkem 0.2.0 usage notes"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: MLKEM768-P256 and MLKEM1024-P384
  - id: key-exchange-5
    url: https://raw.githubusercontent.com/dajiaji/webpqc/f43484cdea5ccfbf082afdea017164142664fc6e/packages/hybridkem/README.md
    title: "@webpqc/hybridkem 0.2.0 usage notes"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: No bundled ML-KEM implementation.
  - id: key-exchange-6
    url: https://raw.githubusercontent.com/dajiaji/webpqc/f43484cdea5ccfbf082afdea017164142664fc6e/packages/hybridkem/README.md
    title: "@webpqc/hybridkem 0.2.0 usage notes"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: This example uses MLKEM768-X25519 (X-Wing)
  - id: signatures-7
    url: https://registry.npmjs.org/%40webpqc%2Fhybridkem/0.2.0
    title: "@webpqc/hybridkem 0.2.0 package description"
    published: 2026-12-26
    accessed: 2026-12-29
    quote: Post-quantum/traditional hybrid KEMs (MLKEM768-X25519 (X-Wing), MLKEM768-P256 and MLKEM1024-P384) written in TypeScript for various JavaScript runtimes
scopes:
  - id: kem
    label: Key encapsulation API
    operation: kem
    plane: data
    applies_when: Choose the hybrid suite explicitly. The fallback uses caller-supplied functions for ML-KEM and the classical component.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
      - key-exchange-5
      - key-exchange-6
      - signatures-7
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: Choose the hybrid suite explicitly. The fallback uses caller-supplied functions for ML-KEM and the classical component.
        basis: primary
        since_version: 0.0.1
        algorithm: MLKEM768-X25519, MLKEM768-P256, MLKEM1024-P384
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
          - key-exchange-5
          - key-exchange-6
      - role: local
        capability: signatures
        status: not-applicable
        note: This API performs key establishment. It has no signing operation.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-7
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Select a hybrid KEM such as X-Wing. Supply fallback functions where native support is missing. Draft formats may change.
