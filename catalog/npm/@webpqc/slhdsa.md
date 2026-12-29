---
schema_version: 3
description: WebPQC implements SLH-DSA signatures for TypeScript applications.
description_source: https://raw.githubusercontent.com/dajiaji/webpqc/56d3510b19b279abe3b5eeb03bcf1ff224a97136/packages/slhdsa/README.md
latest_known_version: 1.0.0
latest_known_version_source: https://registry.npmjs.org/%40webpqc%2Fslhdsa/latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The package exposes signing and verification operations.
  phase: runtime
aliases: []
registry: npm/@webpqc/slhdsa
id: "@webpqc/slhdsa"
name: "@webpqc/slhdsa"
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
    - url: https://registry.npmjs.org/%40webpqc%2Fslhdsa/1.0.0
      title: "@webpqc/slhdsa 1.0.0 package description"
      published: 2026-12-26
      accessed: 2026-12-29
      quote: An SLH-DSA (NIST FIPS 205) implementation written in TypeScript for various JavaScript runtimes
signatures:
  status: pq-opt-in
  since_version: 0.0.1
  algorithm: SLH-DSA
  note: Create an SLH-DSA signer for a specific parameter set, with a fallback for runtimes without native support.
  sources:
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/56d3510b19b279abe3b5eeb03bcf1ff224a97136/packages/slhdsa/README.md
      title: "@webpqc/slhdsa 1.0.0 API example"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: const signer = await createSlhDsaShake128fSigner(sk, {
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/3a811119e467df824eb26c87c3629467ca0753ac/packages/slhdsa/README.md
      title: "@webpqc/slhdsa 0.0.1 usage"
      published: 2026-11-29
      accessed: 2026-12-28
      quote: const signer = await createSlhDsaShake128sSigner();
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/56d3510b19b279abe3b5eeb03bcf1ff224a97136/packages/slhdsa/README.md
      title: "@webpqc/slhdsa 1.0.0 usage notes"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: This package is unaudited.
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/56d3510b19b279abe3b5eeb03bcf1ff224a97136/packages/slhdsa/README.md
      title: "@webpqc/slhdsa 1.0.0 usage notes"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: An SLH-DSA (NIST FIPS 205) implementation written in TypeScript.
  requires:
    - api-call
summary: Select the pure SLH-DSA signing API. The publisher describes the package as unaudited.
last_verified: 2026-12-29
confidence: primary
dependencies: []
headline_scope: signing
scope_sources:
  - id: key-exchange-1
    url: https://registry.npmjs.org/%40webpqc%2Fslhdsa/1.0.0
    title: "@webpqc/slhdsa 1.0.0 package description"
    published: 2026-12-26
    accessed: 2026-12-29
    quote: An SLH-DSA (NIST FIPS 205) implementation written in TypeScript for various JavaScript runtimes
  - id: signatures-2
    url: https://raw.githubusercontent.com/dajiaji/webpqc/56d3510b19b279abe3b5eeb03bcf1ff224a97136/packages/slhdsa/README.md
    title: "@webpqc/slhdsa 1.0.0 API example"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: const signer = await createSlhDsaShake128fSigner(sk, {
  - id: signatures-3
    url: https://raw.githubusercontent.com/dajiaji/webpqc/3a811119e467df824eb26c87c3629467ca0753ac/packages/slhdsa/README.md
    title: "@webpqc/slhdsa 0.0.1 usage"
    published: 2026-11-29
    accessed: 2026-12-28
    quote: const signer = await createSlhDsaShake128sSigner();
  - id: signatures-4
    url: https://raw.githubusercontent.com/dajiaji/webpqc/56d3510b19b279abe3b5eeb03bcf1ff224a97136/packages/slhdsa/README.md
    title: "@webpqc/slhdsa 1.0.0 usage notes"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: This package is unaudited.
  - id: signatures-5
    url: https://raw.githubusercontent.com/dajiaji/webpqc/56d3510b19b279abe3b5eeb03bcf1ff224a97136/packages/slhdsa/README.md
    title: "@webpqc/slhdsa 1.0.0 usage notes"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: An SLH-DSA (NIST FIPS 205) implementation written in TypeScript.
scopes:
  - id: signing
    label: Signature API
    operation: signing
    plane: data
    applies_when: Create an SLH-DSA signer for a specific parameter set, with a fallback for runtimes without native support.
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
        note: Create an SLH-DSA signer for a specific parameter set, with a fallback for runtimes without native support.
        basis: primary
        since_version: 0.0.1
        algorithm: SLH-DSA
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

Select the pure SLH-DSA signing API. The publisher describes the package as unaudited.
