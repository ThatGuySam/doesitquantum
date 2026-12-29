---
schema_version: 3
description: WebPQC provides TypeScript and Web Crypto APIs for ML-KEM key encapsulation.
description_source: https://raw.githubusercontent.com/dajiaji/webpqc/89e2b2399f0fdd04d490578351b8a8d0a4cba3c6/packages/mlkem/README.md
latest_known_version: 4.0.0
latest_known_version_source: https://registry.npmjs.org/%40webpqc%2Fmlkem/latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The package exposes a public-key encapsulation API.
  phase: runtime
aliases:
  - npm/mlkem
registry: npm/@webpqc/mlkem
id: "@webpqc/mlkem"
name: "@webpqc/mlkem"
kind: package
ecosystem: npm
vendor: dajiaji
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: pq-opt-in
  since_version: 0.0.1
  algorithm: ML-KEM
  note: Call the ML-KEM API for the chosen parameter set. The publisher recommends the scoped package name.
  sources:
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/89e2b2399f0fdd04d490578351b8a8d0a4cba3c6/packages/mlkem/README.md
      title: "@webpqc/mlkem 4.0.0 API example"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: const sender = await createMlKem768Encapsulator(pk);
    - url: https://raw.githubusercontent.com/dajiaji/crystals-kyber-js/c6d4135adaa548b9129168662c115887b2ab3b30/packages/mlkem/README.md
      title: "@webpqc/mlkem 0.0.1 usage"
      published: 2026-11-22
      accessed: 2026-12-28
      quote: An ML-KEM (NIST FIPS 203) and CRYSTALS-KYBER implementation written in TypeScript.
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/89e2b2399f0fdd04d490578351b8a8d0a4cba3c6/packages/mlkem/README.md
      title: "@webpqc/mlkem 4.0.0 usage notes"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: ML-KEM-512, ML-KEM-768 and ML-KEM-1024.
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/89e2b2399f0fdd04d490578351b8a8d0a4cba3c6/packages/mlkem/README.md
      title: "@webpqc/mlkem 4.0.0 usage notes"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: "npm install @webpqc/mlkem # or mlkem (@webpqc/mlkem is recommended)"
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/89e2b2399f0fdd04d490578351b8a8d0a4cba3c6/packages/mlkem/README.md
      title: "@webpqc/mlkem 4.0.0 usage notes"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: |-
        Uses the native ML-KEM of the Web Cryptography API, and the TypeScript
          implementation, which an application passes as a fallback
  requires:
    - api-call
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: This API performs key establishment. It has no signing operation.
  sources:
    - url: https://registry.npmjs.org/%40webpqc%2Fmlkem/4.0.0
      title: "@webpqc/mlkem 4.0.0 package description"
      published: 2026-12-26
      accessed: 2026-12-29
      quote: An ML-KEM/CRYSTALS-KYBER implementation written in TypeScript for various JavaScript runtimes
summary: Select a parameter set and use native Web Crypto or supply the TypeScript fallback. The project also publishes this package as mlkem.
last_verified: 2026-12-29
confidence: primary
dependencies: []
headline_scope: kem
scope_sources:
  - id: key-exchange-1
    url: https://raw.githubusercontent.com/dajiaji/webpqc/89e2b2399f0fdd04d490578351b8a8d0a4cba3c6/packages/mlkem/README.md
    title: "@webpqc/mlkem 4.0.0 API example"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: const sender = await createMlKem768Encapsulator(pk);
  - id: key-exchange-2
    url: https://raw.githubusercontent.com/dajiaji/crystals-kyber-js/c6d4135adaa548b9129168662c115887b2ab3b30/packages/mlkem/README.md
    title: "@webpqc/mlkem 0.0.1 usage"
    published: 2026-11-22
    accessed: 2026-12-28
    quote: An ML-KEM (NIST FIPS 203) and CRYSTALS-KYBER implementation written in TypeScript.
  - id: key-exchange-3
    url: https://raw.githubusercontent.com/dajiaji/webpqc/89e2b2399f0fdd04d490578351b8a8d0a4cba3c6/packages/mlkem/README.md
    title: "@webpqc/mlkem 4.0.0 usage notes"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: ML-KEM-512, ML-KEM-768 and ML-KEM-1024.
  - id: key-exchange-4
    url: https://raw.githubusercontent.com/dajiaji/webpqc/89e2b2399f0fdd04d490578351b8a8d0a4cba3c6/packages/mlkem/README.md
    title: "@webpqc/mlkem 4.0.0 usage notes"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: "npm install @webpqc/mlkem # or mlkem (@webpqc/mlkem is recommended)"
  - id: key-exchange-5
    url: https://raw.githubusercontent.com/dajiaji/webpqc/89e2b2399f0fdd04d490578351b8a8d0a4cba3c6/packages/mlkem/README.md
    title: "@webpqc/mlkem 4.0.0 usage notes"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: |-
      Uses the native ML-KEM of the Web Cryptography API, and the TypeScript
        implementation, which an application passes as a fallback
  - id: signatures-6
    url: https://registry.npmjs.org/%40webpqc%2Fmlkem/4.0.0
    title: "@webpqc/mlkem 4.0.0 package description"
    published: 2026-12-26
    accessed: 2026-12-29
    quote: An ML-KEM/CRYSTALS-KYBER implementation written in TypeScript for various JavaScript runtimes
scopes:
  - id: kem
    label: Key encapsulation API
    operation: kem
    plane: data
    applies_when: Call the ML-KEM API for the chosen parameter set. The publisher recommends the scoped package name.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
      - key-exchange-5
      - signatures-6
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: Call the ML-KEM API for the chosen parameter set. The publisher recommends the scoped package name.
        basis: primary
        since_version: 0.0.1
        algorithm: ML-KEM
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
          - key-exchange-5
      - role: local
        capability: signatures
        status: not-applicable
        note: This API performs key establishment. It has no signing operation.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-6
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Select a parameter set and use native Web Crypto or supply the TypeScript fallback. The project also publishes this package as mlkem.
