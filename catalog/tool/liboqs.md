---
schema_version: 3
description: liboqs is a C library of cryptographic algorithms for key exchange and signatures.
description_source: https://github.com/open-quantum-safe/liboqs
latest_known_version: 0.17.0
latest_known_version_source: https://github.com/open-quantum-safe/liboqs/releases.atom
latest_known_version_checked: 2026-12-30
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
  status: pq-opt-in
  requires: [api-call]
  since_version: 0.11.0 (final ML-KEM)
  algorithm: ML-KEM
  note: Version 0.11.0 updated ML-KEM to FIPS 203 and retained pre-standard Kyber. Version 0.17.0 removed the libjade Kyber implementations. Open Quantum Safe describes liboqs as a research and prototyping library. Its separate oqs-provider prototype integrates hybrid exchange with TLS 1.3.
  sources:
    - url: https://github.com/open-quantum-safe/liboqs/blob/0.17.0/README.md
      title: liboqs README (0.17.0)
      published: null
      accessed: 2026-12-09
      quote: Names of algorithms standardized by NIST — ML-KEM, ML-DSA, and SLH-DSA — are stable
    - url: https://api.github.com/repos/open-quantum-safe/liboqs/releases/tags/0.11.0
      title: api.github.com/repos/open-quantum-safe/liboqs/releases/tags/0.11.0
      published: 2024-09-27
      accessed: 2026-12-09
      quote: This release updates ML-KEM implementations to their [final FIPS 203]
    - url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs/0.17.0/README.md"
      title: "liboqs 0.17.0 security limitations"
      published: null
      accessed: "2026-12-13"
      quote: "This library is meant to help with research and prototyping."
    - url: "https://github.com/open-quantum-safe/liboqs/releases/tag/0.17.0"
      title: "liboqs 0.17.0 protocol integrations"
      published: null
      accessed: "2026-12-13"
      quote: "oqs-provider: A standalone prototype OpenSSL 3 provider enabling liboqs-based quantum-safe and hybrid key authentication and exchange for TLS 1.3"
    - url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs/0.17.0/tests/example_kem.c"
      title: "liboqs 0.17.0 key encapsulation example"
      published: null
      accessed: "2026-12-28"
      quote: "kem = OQS_KEM_new(OQS_KEM_alg_ml_kem_768);"
    - url: https://github.com/open-quantum-safe/liboqs/releases/tag/0.17.0
      title: "liboqs 0.17.0 release notes"
      published: null
      accessed: 2026-12-30
      quote: "The libjade Kyber implementations were removed"
signatures:
  status: pq-opt-in
  requires: [api-call]
  since_version: 0.12.0 (final ML-DSA)
  algorithm: ML-DSA, SLH-DSA
  note: Version 0.12.0 updated ML-DSA to FIPS 204. Version 0.15.0 integrated SLH-DSA. Callers select the signature algorithm through the API.
  sources:
    - url: https://github.com/open-quantum-safe/liboqs/blob/0.17.0/README.md
      title: liboqs README (0.17.0)
      published: null
      accessed: 2026-12-09
      quote: Names of algorithms standardized by NIST — ML-KEM, ML-DSA, and SLH-DSA — are stable
    - url: https://api.github.com/repos/open-quantum-safe/liboqs/releases/tags/0.12.0
      title: api.github.com/repos/open-quantum-safe/liboqs/releases/tags/0.12.0
      published: 2024-12-10
      accessed: 2026-12-09
      quote: This release updates the ML-DSA implementation to the [final FIPS 204]
    - url: "https://github.com/open-quantum-safe/liboqs/releases/tag/0.15.0"
      title: "liboqs 0.15.0 release notes"
      published: null
      accessed: "2026-12-13"
      quote: "Integrated SLH-DSA implementation from pq-code-package/slhdsa-c"
    - url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs/0.17.0/tests/example_sig.c"
      title: "liboqs 0.17.0 signing example"
      published: null
      accessed: "2026-12-28"
      quote: "sig = OQS_SIG_new(OQS_SIG_alg_ml_dsa_65);"
summary: "Choose the algorithm and check the integration that puts it on the wire."
last_verified: "2026-12-30"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - id: primitive-api
    url: https://github.com/open-quantum-safe/liboqs/blob/0.17.0/README.md
    title: liboqs README (0.17.0)
    quote: Names of algorithms standardized by NIST — ML-KEM, ML-DSA, and SLH-DSA — are stable
    published: null
    accessed: 2026-12-09
  - id: final-mlkem
    url: https://api.github.com/repos/open-quantum-safe/liboqs/releases/tags/0.11.0
    title: api.github.com/repos/open-quantum-safe/liboqs/releases/tags/0.11.0
    quote: This release updates ML-KEM implementations to their [final FIPS 203]
    published: 2024-09-27
    accessed: 2026-12-09
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs/0.17.0/tests/example_kem.c"
    title: "liboqs 0.17.0 key encapsulation example"
    published: null
    accessed: "2026-12-28"
    quote: "kem = OQS_KEM_new(OQS_KEM_alg_ml_kem_768);"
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
          - key-exchange-setup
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
