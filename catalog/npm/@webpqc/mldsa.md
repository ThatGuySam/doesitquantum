---
schema_version: 3
description: WebPQC exposes ML-DSA signing and verification in TypeScript.
description_source: https://raw.githubusercontent.com/dajiaji/webpqc/770028cc6cedd9f10a321c9b3c51de9652aef9cb/packages/mldsa/README.md
latest_known_version: 1.0.0
latest_known_version_source: https://registry.npmjs.org/%40webpqc%2Fmldsa/latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The package exposes signing and verification operations.
  phase: runtime
aliases: []
registry: npm/@webpqc/mldsa
id: "@webpqc/mldsa"
name: "@webpqc/mldsa"
kind: package
ecosystem: npm
vendor: dajiaji
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: This signing operation has no key exchange step.
  sources:
    - url: https://registry.npmjs.org/%40webpqc%2Fmldsa/1.0.0
      title: "@webpqc/mldsa 1.0.0 package description"
      published: 2026-12-25
      accessed: 2026-12-29
      quote: An ML-DSA (NIST FIPS 204) implementation written in TypeScript for various JavaScript runtimes
signatures:
  status: pq-opt-in
  since_version: 0.0.1
  algorithm: ML-DSA
  note: Create a signer or verifier for the chosen ML-DSA parameter set.
  sources:
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/770028cc6cedd9f10a321c9b3c51de9652aef9cb/packages/mldsa/README.md
      title: "@webpqc/mldsa 1.0.0 API example"
      published: 2026-12-25
      accessed: 2026-12-28
      quote: "const signer = await createMlDsa65Signer(sk, { fallback: mlDsa65Sign });"
    - url: https://raw.githubusercontent.com/dajiaji/crystals-kyber-js/b31ed1b174f24e0cfd0a2fb67ccef5d1c9ee49be/packages/mldsa/README.md
      title: "@webpqc/mldsa 0.0.1 usage"
      published: 2026-11-28
      accessed: 2026-12-28
      quote: const signer = await createMlDsa65Signer();
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/770028cc6cedd9f10a321c9b3c51de9652aef9cb/packages/mldsa/README.md
      title: "@webpqc/mldsa 1.0.0 usage notes"
      published: 2026-12-25
      accessed: 2026-12-28
      quote: with ML-DSA-44, ML-DSA-65 and ML-DSA-87.
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/770028cc6cedd9f10a321c9b3c51de9652aef9cb/packages/mldsa/README.md
      title: "@webpqc/mldsa 1.0.0 usage notes"
      published: 2026-12-25
      accessed: 2026-12-28
      quote: This package is unaudited.
  requires:
    - api-call
summary: Choose an ML-DSA parameter set and provide a fallback if the runtime lacks native support. The publisher reports no audit.
last_verified: 2026-12-29
confidence: primary
dependencies: []
headline_scope: signing
scope_sources:
  - id: key-exchange-1
    url: https://registry.npmjs.org/%40webpqc%2Fmldsa/1.0.0
    title: "@webpqc/mldsa 1.0.0 package description"
    published: 2026-12-25
    accessed: 2026-12-29
    quote: An ML-DSA (NIST FIPS 204) implementation written in TypeScript for various JavaScript runtimes
  - id: signatures-2
    url: https://raw.githubusercontent.com/dajiaji/webpqc/770028cc6cedd9f10a321c9b3c51de9652aef9cb/packages/mldsa/README.md
    title: "@webpqc/mldsa 1.0.0 API example"
    published: 2026-12-25
    accessed: 2026-12-28
    quote: "const signer = await createMlDsa65Signer(sk, { fallback: mlDsa65Sign });"
  - id: signatures-3
    url: https://raw.githubusercontent.com/dajiaji/crystals-kyber-js/b31ed1b174f24e0cfd0a2fb67ccef5d1c9ee49be/packages/mldsa/README.md
    title: "@webpqc/mldsa 0.0.1 usage"
    published: 2026-11-28
    accessed: 2026-12-28
    quote: const signer = await createMlDsa65Signer();
  - id: signatures-4
    url: https://raw.githubusercontent.com/dajiaji/webpqc/770028cc6cedd9f10a321c9b3c51de9652aef9cb/packages/mldsa/README.md
    title: "@webpqc/mldsa 1.0.0 usage notes"
    published: 2026-12-25
    accessed: 2026-12-28
    quote: with ML-DSA-44, ML-DSA-65 and ML-DSA-87.
  - id: signatures-5
    url: https://raw.githubusercontent.com/dajiaji/webpqc/770028cc6cedd9f10a321c9b3c51de9652aef9cb/packages/mldsa/README.md
    title: "@webpqc/mldsa 1.0.0 usage notes"
    published: 2026-12-25
    accessed: 2026-12-28
    quote: This package is unaudited.
scopes:
  - id: signing
    label: Signature API
    operation: signing
    plane: data
    applies_when: Create a signer or verifier for the chosen ML-DSA parameter set.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-2
      - signatures-3
      - signatures-4
      - signatures-5
    claims:
      - role: local
        capability: key_exchange
        status: not-applicable
        note: This signing operation has no key exchange step.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Create a signer or verifier for the chosen ML-DSA parameter set.
        basis: primary
        since_version: 0.0.1
        algorithm: ML-DSA
        source_refs:
          - signatures-2
          - signatures-3
          - signatures-4
          - signatures-5
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Choose an ML-DSA parameter set and provide a fallback if the runtime lacks native support. The publisher reports no audit.
