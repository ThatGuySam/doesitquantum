---
schema_version: 3
description: WebPQC offers an experimental TypeScript implementation of Falcon signatures.
description_source: https://raw.githubusercontent.com/dajiaji/webpqc/90b31a783049cfd604b370623800515e18a889a6/packages/fndsa/README.md
latest_known_version: 0.3.0
latest_known_version_source: https://registry.npmjs.org/%40webpqc%2Ffndsa/latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The package exposes signing and verification operations.
  phase: runtime
aliases: []
registry: npm/@webpqc/fndsa
id: "@webpqc/fndsa"
name: "@webpqc/fndsa"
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
    - url: https://registry.npmjs.org/%40webpqc%2Ffndsa/0.3.0
      title: "@webpqc/fndsa 0.3.0 package description"
      published: 2026-12-26
      accessed: 2026-12-29
      quote: An experimental FN-DSA (Falcon) implementation written in TypeScript for various JavaScript runtimes
signatures:
  status: pq-opt-in
  since_version: 0.0.1
  algorithm: Falcon round 3
  note: Use the experimental Falcon signing API with a compatible verifier. The publisher describes this implementation as unaudited.
  sources:
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/90b31a783049cfd604b370623800515e18a889a6/packages/fndsa/README.md
      title: "@webpqc/fndsa 0.3.0 API example"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: "const signer = await createFnDsa512Signer(sk, { fallback: fnDsa512Sign });"
    - url: https://registry.npmjs.org/%40webpqc%2Ffndsa/0.0.1
      title: "@webpqc/fndsa 0.0.1 publisher description"
      published: 2026-12-05
      accessed: 2026-12-29
      quote: An experimental FN-DSA (Falcon) implementation written in TypeScript for various JavaScript runtimes
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/90b31a783049cfd604b370623800515e18a889a6/packages/fndsa/README.md
      title: "@webpqc/fndsa 0.3.0 experimental status"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: This package is experimental and unaudited.
    - url: https://raw.githubusercontent.com/dajiaji/webpqc/90b31a783049cfd604b370623800515e18a889a6/packages/fndsa/README.md
      title: "@webpqc/fndsa 0.3.0 usage notes"
      published: 2026-12-26
      accessed: 2026-12-28
      quote: names refer to round 3 Falcon. Expect keys and signatures to change with
  requires:
    - api-call
    - preview
summary: The FN-DSA name refers to round 3 Falcon. The publisher expects key and signature formats to change with FIPS 206.
last_verified: 2026-12-29
confidence: primary
dependencies: []
headline_scope: signing
scope_sources:
  - id: key-exchange-1
    url: https://registry.npmjs.org/%40webpqc%2Ffndsa/0.3.0
    title: "@webpqc/fndsa 0.3.0 package description"
    published: 2026-12-26
    accessed: 2026-12-29
    quote: An experimental FN-DSA (Falcon) implementation written in TypeScript for various JavaScript runtimes
  - id: signatures-2
    url: https://raw.githubusercontent.com/dajiaji/webpqc/90b31a783049cfd604b370623800515e18a889a6/packages/fndsa/README.md
    title: "@webpqc/fndsa 0.3.0 API example"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: "const signer = await createFnDsa512Signer(sk, { fallback: fnDsa512Sign });"
  - id: signatures-3
    url: https://registry.npmjs.org/%40webpqc%2Ffndsa/0.0.1
    title: "@webpqc/fndsa 0.0.1 publisher description"
    published: 2026-12-05
    accessed: 2026-12-29
    quote: An experimental FN-DSA (Falcon) implementation written in TypeScript for various JavaScript runtimes
  - id: signatures-4
    url: https://raw.githubusercontent.com/dajiaji/webpqc/90b31a783049cfd604b370623800515e18a889a6/packages/fndsa/README.md
    title: "@webpqc/fndsa 0.3.0 experimental status"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: This package is experimental and unaudited.
  - id: signatures-5
    url: https://raw.githubusercontent.com/dajiaji/webpqc/90b31a783049cfd604b370623800515e18a889a6/packages/fndsa/README.md
    title: "@webpqc/fndsa 0.3.0 usage notes"
    published: 2026-12-26
    accessed: 2026-12-28
    quote: names refer to round 3 Falcon. Expect keys and signatures to change with
scopes:
  - id: signing
    label: Signature API
    operation: signing
    plane: data
    applies_when: Use the experimental Falcon signing API with a compatible verifier. The publisher describes this implementation as unaudited.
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
        note: Use the experimental Falcon signing API with a compatible verifier. The publisher describes this implementation as unaudited.
        basis: primary
        since_version: 0.0.1
        algorithm: Falcon round 3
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

The FN-DSA name refers to round 3 Falcon. The publisher expects key and signature formats to change with FIPS 206.
