---
schema_version: 3
description: WebPQC exposes experimental HQC key encapsulation in TypeScript.
description_source: https://raw.githubusercontent.com/dajiaji/webpqc/3a32f28fe8e50ff56f3f7a533f65576983434b2a/packages/hqc/README.md
latest_known_version: 0.3.0
latest_known_version_source: https://registry.npmjs.org/%40webpqc%2Fhqc/latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The package exposes a public-key encapsulation API.
  phase: runtime
aliases: []
registry: npm/@webpqc/hqc
id: "@webpqc/hqc"
name: "@webpqc/hqc"
kind: package
ecosystem: npm
vendor: dajiaji
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: pq-opt-in
  since_version: 0.0.1
  algorithm: HQC v5.1
  note: Select the HQC encapsulation API and provide the fallback implementation. The package is experimental and unaudited.
  sources:
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/3a32f28fe8e50ff56f3f7a533f65576983434b2a/packages/hqc/README.md
      title: "@webpqc/hqc 0.3.0 API example"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: "const sender = await createHqc3Encapsulator(pkR, { fallback: hqc3Encap });"
    - url: https://raw.githubusercontent.com/dajiaji/crystals-kyber-js/f72fc68ffe430adeb7ea445a2261930f7e600a76/packages/hqc/README.md
      title: "@webpqc/hqc 0.0.1 usage"
      published: 2026-11-28
      accessed: 2026-12-28
      quote: "support: HQC-1, HQC-3 and HQC-5."
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/3a32f28fe8e50ff56f3f7a533f65576983434b2a/packages/hqc/README.md
      title: "@webpqc/hqc 0.3.0 experimental status"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: This package is experimental and unaudited.
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/3a32f28fe8e50ff56f3f7a533f65576983434b2a/packages/hqc/README.md
      title: "@webpqc/hqc 0.3.0 usage notes"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: incompatible with earlier submissions and may differ from the final FIPS 207
  requires:
    - api-call
    - preview
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: This API performs key establishment. It has no signing operation.
  sources:
    - url: https://registry.npmjs.org/%40webpqc%2Fhqc/0.3.0
      title: "@webpqc/hqc 0.3.0 package description"
      published: 2026-12-26
      accessed: 2026-12-29
      quote: An HQC (Hamming Quasi-Cyclic) implementation written in TypeScript for various JavaScript runtimes
summary: Choose an HQC parameter set and confirm the peer uses v5.1. The publisher warns that the final specification may differ.
last_verified: 2026-12-29
confidence: primary
dependencies: []
headline_scope: kem
scope_sources:
  - id: key-exchange-1
    url: https://raw.githubusercontent.com/dajiaji/webpqc/3a32f28fe8e50ff56f3f7a533f65576983434b2a/packages/hqc/README.md
    title: "@webpqc/hqc 0.3.0 API example"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: "const sender = await createHqc3Encapsulator(pkR, { fallback: hqc3Encap });"
  - id: key-exchange-2
    url: https://raw.githubusercontent.com/dajiaji/crystals-kyber-js/f72fc68ffe430adeb7ea445a2261930f7e600a76/packages/hqc/README.md
    title: "@webpqc/hqc 0.0.1 usage"
    published: 2026-11-28
    accessed: 2026-12-28
    quote: "support: HQC-1, HQC-3 and HQC-5."
  - id: key-exchange-3
    url: https://raw.githubusercontent.com/dajiaji/webpqc/3a32f28fe8e50ff56f3f7a533f65576983434b2a/packages/hqc/README.md
    title: "@webpqc/hqc 0.3.0 experimental status"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: This package is experimental and unaudited.
  - id: key-exchange-4
    url: https://raw.githubusercontent.com/dajiaji/webpqc/3a32f28fe8e50ff56f3f7a533f65576983434b2a/packages/hqc/README.md
    title: "@webpqc/hqc 0.3.0 usage notes"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: incompatible with earlier submissions and may differ from the final FIPS 207
  - id: signatures-5
    url: https://registry.npmjs.org/%40webpqc%2Fhqc/0.3.0
    title: "@webpqc/hqc 0.3.0 package description"
    published: 2026-12-26
    accessed: 2026-12-29
    quote: An HQC (Hamming Quasi-Cyclic) implementation written in TypeScript for various JavaScript runtimes
scopes:
  - id: kem
    label: Key encapsulation API
    operation: kem
    plane: data
    applies_when: Select the HQC encapsulation API and provide the fallback implementation. The package is experimental and unaudited.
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
        note: Select the HQC encapsulation API and provide the fallback implementation. The package is experimental and unaudited.
        basis: primary
        since_version: 0.0.1
        algorithm: HQC v5.1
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

Choose an HQC parameter set and confirm the peer uses v5.1. The publisher warns that the final specification may differ.
