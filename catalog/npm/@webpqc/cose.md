---
schema_version: 3
description: WebPQC signs and verifies CBOR messages and tokens using COSE.
description_source: https://raw.githubusercontent.com/dajiaji/webpqc/3f49dfabf6cb743cd3cf7396d18ef396d0c57447/packages/cose/README.md
latest_known_version: 0.1.0
latest_known_version_source: https://registry.npmjs.org/%40webpqc%2Fcose/latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The package exposes signing and verification operations.
  phase: runtime
aliases: []
registry: npm/@webpqc/cose
id: "@webpqc/cose"
name: "@webpqc/cose"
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
    - url: https://registry.npmjs.org/%40webpqc%2Fcose/0.1.0
      title: "@webpqc/cose 0.1.0 package description"
      published: 2026-12-26
      accessed: 2026-12-29
      quote: PQC signatures in TypeScript with COSE_Key, COSE_Sign1 and CWT
signatures:
  status: pq-opt-in
  since_version: 0.0.1
  algorithm: ML-DSA
  note: Supply an ML-DSA signer for the COSE_Sign1 operation. The caller selects the signer or verifier.
  sources:
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/3f49dfabf6cb743cd3cf7396d18ef396d0c57447/packages/cose/README.md
      title: "@webpqc/cose 0.1.0 API example"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: const message = await signCoseSign1(signer, payload, {
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/233e47235688a2ddea5a43fe9415b0fcf78353ee/packages/cose/README.md
      title: "@webpqc/cose 0.0.1 usage"
      published: 2026-12-25
      accessed: 2026-12-28
      quote: const message = await signCoseSign1(signer, payload, {
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/3f49dfabf6cb743cd3cf7396d18ef396d0c57447/packages/cose/README.md
      title: "@webpqc/cose 0.1.0 experimental status"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: Experimental and unaudited. Draft identifiers and wire formats may change.
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/3f49dfabf6cb743cd3cf7396d18ef396d0c57447/packages/cose/README.md
      title: "@webpqc/cose 0.1.0 usage notes"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: "const signer = await createMlDsa65Signer(sk, { fallback: mlDsa65Sign });"
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/3f49dfabf6cb743cd3cf7396d18ef396d0c57447/packages/cose/README.md
      title: "@webpqc/cose 0.1.0 usage notes"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: caller supplies the signer or verifier.
  requires:
    - api-call
    - preview
summary: The experimental COSE_Sign1 example uses a caller-supplied ML-DSA-65 signer. Draft identifiers may change.
last_verified: 2026-12-29
confidence: primary
dependencies: []
headline_scope: signing
scope_sources:
  - id: key-exchange-1
    url: https://registry.npmjs.org/%40webpqc%2Fcose/0.1.0
    title: "@webpqc/cose 0.1.0 package description"
    published: 2026-12-26
    accessed: 2026-12-29
    quote: PQC signatures in TypeScript with COSE_Key, COSE_Sign1 and CWT
  - id: signatures-2
    url: https://raw.githubusercontent.com/dajiaji/webpqc/3f49dfabf6cb743cd3cf7396d18ef396d0c57447/packages/cose/README.md
    title: "@webpqc/cose 0.1.0 API example"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: const message = await signCoseSign1(signer, payload, {
  - id: signatures-3
    url: https://raw.githubusercontent.com/dajiaji/webpqc/233e47235688a2ddea5a43fe9415b0fcf78353ee/packages/cose/README.md
    title: "@webpqc/cose 0.0.1 usage"
    published: 2026-12-25
    accessed: 2026-12-28
    quote: const message = await signCoseSign1(signer, payload, {
  - id: signatures-4
    url: https://raw.githubusercontent.com/dajiaji/webpqc/3f49dfabf6cb743cd3cf7396d18ef396d0c57447/packages/cose/README.md
    title: "@webpqc/cose 0.1.0 experimental status"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: Experimental and unaudited. Draft identifiers and wire formats may change.
  - id: signatures-5
    url: https://raw.githubusercontent.com/dajiaji/webpqc/3f49dfabf6cb743cd3cf7396d18ef396d0c57447/packages/cose/README.md
    title: "@webpqc/cose 0.1.0 usage notes"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: "const signer = await createMlDsa65Signer(sk, { fallback: mlDsa65Sign });"
  - id: signatures-6
    url: https://raw.githubusercontent.com/dajiaji/webpqc/3f49dfabf6cb743cd3cf7396d18ef396d0c57447/packages/cose/README.md
    title: "@webpqc/cose 0.1.0 usage notes"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: caller supplies the signer or verifier.
scopes:
  - id: signing
    label: Signature API
    operation: signing
    plane: data
    applies_when: Supply an ML-DSA signer for the COSE_Sign1 operation. The caller selects the signer or verifier.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-2
      - signatures-3
      - signatures-4
      - signatures-5
      - signatures-6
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
        note: Supply an ML-DSA signer for the COSE_Sign1 operation. The caller selects the signer or verifier.
        basis: primary
        since_version: 0.0.1
        algorithm: ML-DSA
        source_refs:
          - signatures-2
          - signatures-3
          - signatures-4
          - signatures-5
          - signatures-6
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

The experimental COSE_Sign1 example uses a caller-supplied ML-DSA-65 signer. Draft identifiers may change.
