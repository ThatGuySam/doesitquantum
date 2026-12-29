---
schema_version: 3
description: WebPQC handles JSON Web Keys, compact JSON Web Signatures and signed JSON Web Tokens.
description_source: https://raw.githubusercontent.com/dajiaji/webpqc/b32f00b5edc76a782244d9510235e4151559fdd1/packages/jose/README.md
latest_known_version: 0.3.0
latest_known_version_source: https://registry.npmjs.org/%40webpqc%2Fjose/latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The package exposes signing and verification operations.
  phase: runtime
aliases: []
registry: npm/@webpqc/jose
id: "@webpqc/jose"
name: "@webpqc/jose"
kind: package
ecosystem: npm
vendor: dajiaji
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The JWS operation signs or verifies a message. Importing an ML-KEM key as a JWK establishes no key exchange.
  sources:
    - url: https://registry.npmjs.org/%40webpqc%2Fjose/0.3.0
      title: "@webpqc/jose 0.3.0 package description"
      published: 2026-12-26
      accessed: 2026-12-29
      quote: "JOSE for post-quantum cryptography: JWK (AKP, RFC 9964) for ML-DSA, ML-KEM and SLH-DSA, and JWS and JWT with ML-DSA and SLH-DSA, written in TypeScript for various JavaScript runtimes"
signatures:
  status: pq-opt-in
  since_version: 0.0.1
  algorithm: ML-DSA or SLH-DSA-SHAKE
  note: Sign compact JWS or JWT messages using a caller-provided signer. The project labels these APIs experimental.
  sources:
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/b32f00b5edc76a782244d9510235e4151559fdd1/packages/jose/README.md
      title: "@webpqc/jose 0.3.0 API example"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: const jwt = await signJwt(
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/e013d23c571d7e735b66af757d21dc6aecdfb3b3/packages/jose/README.md
      title: "@webpqc/jose 0.0.1 usage"
      published: 2026-12-05
      accessed: 2026-12-28
      quote: with ML-DSA (RFC 9964) or SLH-DSA.
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/b32f00b5edc76a782244d9510235e4151559fdd1/packages/jose/README.md
      title: "@webpqc/jose 0.3.0 experimental status"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: This package is experimental and unaudited.
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/b32f00b5edc76a782244d9510235e4151559fdd1/packages/jose/README.md
      title: "@webpqc/jose 0.3.0 usage notes"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: Bring your own signer and verifier.
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/b32f00b5edc76a782244d9510235e4151559fdd1/packages/jose/README.md
      title: "@webpqc/jose 0.3.0 usage notes"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: Import and export ML-DSA, ML-KEM and SLH-DSA keys as AKP
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/b32f00b5edc76a782244d9510235e4151559fdd1/packages/jose/README.md
      title: "@webpqc/jose 0.3.0 usage notes"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: |-
        Sign and verify [compact JWSs](https://www.rfc-editor.org/rfc/rfc7515.html)
          and [JWTs](https://www.rfc-editor.org/rfc/rfc7519.html) with ML-DSA or
          SLH-DSA-SHAKE.
  requires:
    - api-call
    - preview
summary: Supply an ML-DSA or SLH-DSA signer for JWS or JWT. Support for importing ML-KEM keys concerns key representation.
last_verified: 2026-12-29
confidence: primary
dependencies: []
headline_scope: signing
scope_sources:
  - id: key-exchange-1
    url: https://registry.npmjs.org/%40webpqc%2Fjose/0.3.0
    title: "@webpqc/jose 0.3.0 package description"
    published: 2026-12-26
    accessed: 2026-12-29
    quote: "JOSE for post-quantum cryptography: JWK (AKP, RFC 9964) for ML-DSA, ML-KEM and SLH-DSA, and JWS and JWT with ML-DSA and SLH-DSA, written in TypeScript for various JavaScript runtimes"
  - id: signatures-2
    url: https://raw.githubusercontent.com/dajiaji/webpqc/b32f00b5edc76a782244d9510235e4151559fdd1/packages/jose/README.md
    title: "@webpqc/jose 0.3.0 API example"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: const jwt = await signJwt(
  - id: signatures-3
    url: https://raw.githubusercontent.com/dajiaji/webpqc/e013d23c571d7e735b66af757d21dc6aecdfb3b3/packages/jose/README.md
    title: "@webpqc/jose 0.0.1 usage"
    published: 2026-12-05
    accessed: 2026-12-28
    quote: with ML-DSA (RFC 9964) or SLH-DSA.
  - id: signatures-4
    url: https://raw.githubusercontent.com/dajiaji/webpqc/b32f00b5edc76a782244d9510235e4151559fdd1/packages/jose/README.md
    title: "@webpqc/jose 0.3.0 experimental status"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: This package is experimental and unaudited.
  - id: signatures-5
    url: https://raw.githubusercontent.com/dajiaji/webpqc/b32f00b5edc76a782244d9510235e4151559fdd1/packages/jose/README.md
    title: "@webpqc/jose 0.3.0 usage notes"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: Bring your own signer and verifier.
  - id: signatures-6
    url: https://raw.githubusercontent.com/dajiaji/webpqc/b32f00b5edc76a782244d9510235e4151559fdd1/packages/jose/README.md
    title: "@webpqc/jose 0.3.0 usage notes"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: Import and export ML-DSA, ML-KEM and SLH-DSA keys as AKP
  - id: signatures-7
    url: https://raw.githubusercontent.com/dajiaji/webpqc/b32f00b5edc76a782244d9510235e4151559fdd1/packages/jose/README.md
    title: "@webpqc/jose 0.3.0 usage notes"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: |-
      Sign and verify [compact JWSs](https://www.rfc-editor.org/rfc/rfc7515.html)
        and [JWTs](https://www.rfc-editor.org/rfc/rfc7519.html) with ML-DSA or
        SLH-DSA-SHAKE.
scopes:
  - id: signing
    label: Signature API
    operation: signing
    plane: data
    applies_when: Sign compact JWS or JWT messages using a caller-provided signer. The project labels these APIs experimental.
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
      - signatures-7
    claims:
      - role: local
        capability: key_exchange
        status: not-applicable
        note: The JWS operation signs or verifies a message. Importing an ML-KEM key as a JWK establishes no key exchange.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Sign compact JWS or JWT messages using a caller-provided signer. The project labels these APIs experimental.
        basis: primary
        since_version: 0.0.1
        algorithm: ML-DSA or SLH-DSA-SHAKE
        source_refs:
          - signatures-2
          - signatures-3
          - signatures-4
          - signatures-5
          - signatures-6
          - signatures-7
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Supply an ML-DSA or SLH-DSA signer for JWS or JWT. Support for importing ML-KEM keys concerns key representation.
