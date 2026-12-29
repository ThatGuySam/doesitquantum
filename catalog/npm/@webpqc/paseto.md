---
schema_version: 3
description: WebPQC creates and checks PASETO tokens and handles PASERK keys.
description_source: https://raw.githubusercontent.com/dajiaji/webpqc/200bd30619509c24e2358adf8d293644946bac3d/packages/paseto/README.md
latest_known_version: 0.1.1
latest_known_version_source: https://registry.npmjs.org/%40webpqc%2Fpaseto/latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The package exposes signing and verification operations.
  phase: runtime
aliases: []
registry: npm/@webpqc/paseto
id: "@webpqc/paseto"
name: "@webpqc/paseto"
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
    - url: https://registry.npmjs.org/%40webpqc%2Fpaseto/0.1.1
      title: "@webpqc/paseto 0.1.1 package description"
      published: 2026-12-26
      accessed: 2026-12-29
      quote: "PASETO for post-quantum cryptography: Version 5 (AES-256-CTR, HMAC-SHA384 and ML-DSA-87) and Version 6 (XChaCha20, BLAKE2b and ML-DSA-44), written in TypeScript for various JavaScript runtimes"
signatures:
  status: pq-opt-in
  since_version: 0.0.1
  algorithm: ML-DSA-87 or ML-DSA-44
  note: Supply an ML-DSA signer for a public token. Select the token version explicitly. The package is experimental.
  sources:
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/200bd30619509c24e2358adf8d293644946bac3d/packages/paseto/README.md
      title: "@webpqc/paseto 0.1.1 API example"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: const signer = await createV6Signer(
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/6bec9a370fdda0682a4c2faf9e26d51529bdd5b5/packages/paseto/README.md
      title: "@webpqc/paseto 0.0.1 usage"
      published: 2026-12-12
      accessed: 2026-12-28
      quote: const signer = await createV6Signer(
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/200bd30619509c24e2358adf8d293644946bac3d/packages/paseto/README.md
      title: "@webpqc/paseto 0.1.1 experimental status"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: This package is experimental and unaudited.
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/200bd30619509c24e2358adf8d293644946bac3d/packages/paseto/README.md
      title: "@webpqc/paseto 0.1.1 usage notes"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: Supply ML-DSA for signed tokens.
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/200bd30619509c24e2358adf8d293644946bac3d/packages/paseto/README.md
      title: "@webpqc/paseto 0.1.1 usage notes"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: |-
        | Version | Encrypted tokens                      | Signed tokens |
        | ------- | ------------------------------------- | ------------- |
        | v5      | AES-256-CTR, HMAC-SHA384, HKDF-SHA384 | ML-DSA-87     |
        | v6      | XChaCha20, BLAKE2b                    | ML-DSA-44     |
  requires:
    - api-call
    - preview
summary: Signed public tokens use ML-DSA-87 in v5 and ML-DSA-44 in v6. Encrypted local tokens use symmetric cryptography.
last_verified: 2026-12-29
confidence: primary
dependencies: []
headline_scope: signing
scope_sources:
  - id: key-exchange-1
    url: https://registry.npmjs.org/%40webpqc%2Fpaseto/0.1.1
    title: "@webpqc/paseto 0.1.1 package description"
    published: 2026-12-26
    accessed: 2026-12-29
    quote: "PASETO for post-quantum cryptography: Version 5 (AES-256-CTR, HMAC-SHA384 and ML-DSA-87) and Version 6 (XChaCha20, BLAKE2b and ML-DSA-44), written in TypeScript for various JavaScript runtimes"
  - id: signatures-2
    url: https://raw.githubusercontent.com/dajiaji/webpqc/200bd30619509c24e2358adf8d293644946bac3d/packages/paseto/README.md
    title: "@webpqc/paseto 0.1.1 API example"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: const signer = await createV6Signer(
  - id: signatures-3
    url: https://raw.githubusercontent.com/dajiaji/webpqc/6bec9a370fdda0682a4c2faf9e26d51529bdd5b5/packages/paseto/README.md
    title: "@webpqc/paseto 0.0.1 usage"
    published: 2026-12-12
    accessed: 2026-12-28
    quote: const signer = await createV6Signer(
  - id: signatures-4
    url: https://raw.githubusercontent.com/dajiaji/webpqc/200bd30619509c24e2358adf8d293644946bac3d/packages/paseto/README.md
    title: "@webpqc/paseto 0.1.1 experimental status"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: This package is experimental and unaudited.
  - id: signatures-5
    url: https://raw.githubusercontent.com/dajiaji/webpqc/200bd30619509c24e2358adf8d293644946bac3d/packages/paseto/README.md
    title: "@webpqc/paseto 0.1.1 usage notes"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: Supply ML-DSA for signed tokens.
  - id: signatures-6
    url: https://raw.githubusercontent.com/dajiaji/webpqc/200bd30619509c24e2358adf8d293644946bac3d/packages/paseto/README.md
    title: "@webpqc/paseto 0.1.1 usage notes"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: |-
      | Version | Encrypted tokens                      | Signed tokens |
      | ------- | ------------------------------------- | ------------- |
      | v5      | AES-256-CTR, HMAC-SHA384, HKDF-SHA384 | ML-DSA-87     |
      | v6      | XChaCha20, BLAKE2b                    | ML-DSA-44     |
scopes:
  - id: signing
    label: Signature API
    operation: signing
    plane: data
    applies_when: Supply an ML-DSA signer for a public token. Select the token version explicitly. The package is experimental.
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
        note: Supply an ML-DSA signer for a public token. Select the token version explicitly. The package is experimental.
        basis: primary
        since_version: 0.0.1
        algorithm: ML-DSA-87 or ML-DSA-44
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

Signed public tokens use ML-DSA-87 in v5 and ML-DSA-44 in v6. Encrypted local tokens use symmetric cryptography.
