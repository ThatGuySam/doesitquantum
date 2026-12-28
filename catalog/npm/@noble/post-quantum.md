---
schema_version: 3
description: This JavaScript library implements key encapsulation and digital signature algorithms from NIST standards.
description_source: https://registry.npmjs.org/@noble%2Fpost-quantum/latest
latest_known_version: 0.8.1
latest_known_version_source: https://registry.npmjs.org/%40noble%2Fpost-quantum/latest
latest_known_version_checked: 2026-12-22
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/@noble/post-quantum
id: "@noble/post-quantum"
name: "@noble/post-quantum"
kind: "package"
ecosystem: "npm"
vendor: "paulmillr"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "0.2.0"
  algorithm: "ML-KEM"
  note: "The 0.1.0 README cites the draft and the 0.2.0 README documents the finalized family."
  sources:
    - url: "https://raw.githubusercontent.com/paulmillr/noble-post-quantum/0.2.0/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "ML-KEM & CRYSTALS-Kyber: lattice-based kem from FIPS-203"
    - url: "https://github.com/paulmillr/noble-post-quantum/releases/tag/0.2.0"
      title: "paulmillr/noble-post-quantum 0.2.0 release notes"
      published: "2024-08-22"
      accessed: "2026-12-03"
      quote: "Update to final FIPS 203, 204, 205 specifications."
    - url: "https://raw.githubusercontent.com/paulmillr/noble-post-quantum/0.8.1/README.md"
      title: "Noble ML-KEM example"
      published: null
      accessed: "2026-12-28"
      quote: "const { cipherText, sharedSecret: bobShared } = ml_kem768.encapsulate(aliceKeys.publicKey);"
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "0.2.0"
  algorithm: "ML-DSA and SLH-DSA"
  note: "Call the named signature API. The 0.1.0 README cites the draft."
  sources:
    - url: "https://raw.githubusercontent.com/paulmillr/noble-post-quantum/0.2.0/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA & CRYSTALS-Dilithium: lattice-based signatures from FIPS-204"
    - url: "https://github.com/paulmillr/noble-post-quantum/releases/tag/0.2.0"
      title: "paulmillr/noble-post-quantum 0.2.0 release notes"
      published: "2024-08-22"
      accessed: "2026-12-03"
      quote: "Update to final FIPS 203, 204, 205 specifications."
    - url: "https://github.com/paulmillr/noble-post-quantum/releases/tag/0.8.0"
      title: "noble-post-quantum 0.8.0 release"
      published: null
      accessed: "2026-12-09"
      quote: "Massive speed-up of ML-KEM, ML-DSA and SLH-DSA: up to 15x!"
    - url: "https://raw.githubusercontent.com/paulmillr/noble-post-quantum/0.8.1/README.md"
      title: "Noble ML-DSA example"
      published: null
      accessed: "2026-12-28"
      quote: "const sig = ml_dsa65.sign(msg, keys.secretKey);"
summary: "Select the ML-KEM, ML-DSA or SLH-DSA API for the cryptographic operation."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://raw.githubusercontent.com/paulmillr/noble-post-quantum/0.2.0/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: 'ML-KEM & CRYSTALS-Kyber: lattice-based kem from FIPS-203'
    id: key-exchange-1
  - url: https://github.com/paulmillr/noble-post-quantum/releases/tag/0.2.0
    title: paulmillr/noble-post-quantum 0.2.0 release notes
    published: '2024-08-22'
    accessed: '2026-12-03'
    quote: Update to final FIPS 203, 204, 205 specifications.
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/paulmillr/noble-post-quantum/0.2.0/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: 'ML-DSA & CRYSTALS-Dilithium: lattice-based signatures from FIPS-204'
    id: signatures-1
  - url: https://github.com/paulmillr/noble-post-quantum/releases/tag/0.2.0
    title: paulmillr/noble-post-quantum 0.2.0 release notes
    published: '2024-08-22'
    accessed: '2026-12-03'
    quote: Update to final FIPS 203, 204, 205 specifications.
    id: signatures-2
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/paulmillr/noble-post-quantum/0.8.1/README.md"
    title: "Noble ML-KEM example"
    published: null
    accessed: "2026-12-28"
    quote: "const { cipherText, sharedSecret: bobShared } = ml_kem768.encapsulate(aliceKeys.publicKey);"
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/paulmillr/noble-post-quantum/0.8.1/README.md"
    title: "Noble ML-DSA example"
    published: null
    accessed: "2026-12-28"
    quote: "const sig = ml_dsa65.sign(msg, keys.secretKey);"
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: Select the ML-KEM, ML-DSA or SLH-DSA API for the cryptographic operation.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - signatures-2
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: The 0.1.0 README cites the draft and the 0.2.0 README documents the finalized family.
        basis: primary
        since_version: 0.2.0
        algorithm: ML-KEM
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-setup
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Call the named signature API. The 0.1.0 README cites the draft.
        basis: primary
        since_version: 0.2.0
        algorithm: ML-DSA and SLH-DSA
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-setup
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: npm/@noble/curves
    constraint: 2.5.2
    usage: runtime
    source: https://registry.npmjs.org/%40noble%2Fpost-quantum/0.8.1
    basis: declared
  - target: npm/@noble/hashes
    constraint: 2.5.1
    usage: runtime
    source: https://registry.npmjs.org/%40noble%2Fpost-quantum/0.8.1
    basis: declared
---

Select the ML-KEM, ML-DSA or SLH-DSA API for the cryptographic operation.
