---
schema_version: 3
description: liboqs is a C library of cryptographic algorithms for key exchange and signatures.
description_source: https://github.com/open-quantum-safe/liboqs
latest_known_version: 0.17.0
latest_known_version_source: https://github.com/open-quantum-safe/liboqs/releases.atom
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "liboqs"
name: "liboqs"
kind: "software"
ecosystem: "tool"
vendor: "Open Quantum Safe"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "0.11.0 (final ML-KEM)"
  algorithm: "ML-KEM"
  note: "Select the KEM through the API; 0.11.0 updated ML-KEM to FIPS 203 and retained pre-standard Kyber."
  sources:
    - url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs/main/README.md"
      title: "raw.githubusercontent.com/open-quantum-safe/liboqs/main/README.md"
      published: null
      accessed: "2026-12-03"
      quote: "ML-KEM | Standardized by"
    - url: "https://api.github.com/repos/open-quantum-safe/liboqs/releases/tags/0.11.0"
      title: "api.github.com/repos/open-quantum-safe/liboqs/releases/tags/0.11.0"
      published: "2024-09-27"
      accessed: "2026-12-03"
      quote: "This release updates ML-KEM implementations to their [final FIPS 203]"
signatures:
  status: "pq-opt-in"
  since_version: "0.12.0 (final ML-DSA)"
  algorithm: "ML-DSA, SLH-DSA"
  note: "Select the signature through the API; 0.12.0 updated ML-DSA to FIPS 204."
  sources:
    - url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs/main/README.md"
      title: "raw.githubusercontent.com/open-quantum-safe/liboqs/main/README.md"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA | Standardized by"
    - url: "https://api.github.com/repos/open-quantum-safe/liboqs/releases/tags/0.12.0"
      title: "api.github.com/repos/open-quantum-safe/liboqs/releases/tags/0.12.0"
      published: "2024-12-10"
      accessed: "2026-12-03"
      quote: "This release updates the ML-DSA implementation to the [final FIPS 204]"
summary: "Choose the algorithm and check the integration that puts it on the wire."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - id: primitive-api
    url: https://raw.githubusercontent.com/open-quantum-safe/liboqs/main/README.md
    title: Open Quantum Safe · liboqs API
    quote: a common API for these algorithms
    published: null
    accessed: 2026-12-03
  - id: final-mlkem
    url: https://api.github.com/repos/open-quantum-safe/liboqs/releases/tags/0.11.0
    title: api.github.com/repos/open-quantum-safe/liboqs/releases/tags/0.11.0
    quote: This release updates ML-KEM implementations to their [final FIPS 203]
    published: 2024-09-27
    accessed: 2026-12-03
scopes:
  - id: primitive-api
    label: Primitive API
    operation: library-api
    plane: data
    applies_when: A caller selects a primitive using the liboqs API.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - primitive-api
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        basis: primary
        source_refs:
          - primitive-api
          - final-mlkem
        note: Choose an ML-KEM implementation through the API. The primitive library has no network endpoint in this operation.
        since_version: 0.11.0 (final ML-KEM)
        algorithm: ML-KEM
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: tool/openssl
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/liboqs.json
    basis: declared
---

Choose the algorithm and check the integration that puts it on the wire.
