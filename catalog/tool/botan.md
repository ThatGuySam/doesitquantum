---
schema_version: 3
description: Botan is a C++ library for cryptographic operations.
description_source: https://github.com/randombit/botan
latest_known_version: 3.14.1
latest_known_version_source: https://botan.randombit.net/releases/
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "botan"
name: "Botan"
kind: "software"
ecosystem: "tool"
vendor: "Botan"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: pq-default
  since_version: 3.7.0
  algorithm: X25519MLKEM768
  note: The application must use Botan’s TLS stack with a policy permitting this group, and the peer must negotiate it. Classical groups remain available.
  sources:
    - url: https://botan.randombit.net/news.html
      title: Botan 3.7.0 release notes
      published: 2025-02-04
      accessed: 2026-12-09
      quote: by default for clients and servers
    - url: https://botan.randombit.net/handbook/api_ref/tls.html
      title: Botan TLS policies
      published: null
      accessed: 2026-12-09
      quote: HYBRID_X25519_ML_KEM_768 (“x25519/ML-KEM-768”)
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "3.6.0"
  algorithm: "ML-DSA and SLH-DSA"
  note: "Callers select the signature algorithm and use compatible keys. This rating covers the cryptographic APIs."
  sources:
    - url: "https://botan.randombit.net/news.html"
      title: "Botan 3.6.0 release notes"
      published: null
      accessed: "2026-12-03"
      quote: "Add support for FIPS 204 ML-DSA"
    - url: "https://raw.githubusercontent.com/randombit/botan/3.14.1/src/lib/pubkey/pk_algs.cpp"
      title: "Botan 3.14.1 signature key generation"
      published: null
      accessed: "2026-12-28"
      quote: "return std::make_unique<ML_DSA_PrivateKey>(rng, mode);"
    - url: "https://raw.githubusercontent.com/randombit/botan/3.14.1/src/lib/pubkey/pk_algs.cpp"
      title: "Botan 3.14.1 SLH-DSA key generation"
      published: null
      accessed: "2026-12-28"
      quote: "return std::make_unique<SLH_DSA_PrivateKey>(rng, slh_dsa_params);"
summary: Botan 3.7+ enables hybrid ML-KEM TLS key exchange by default with compatible peers and policy. Its 3.6+ ML-DSA and SLH-DSA signature APIs require explicit algorithm and key selection. They do not imply TLS authentication.
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "botan.randombit.net"
statements:
  - url: "https://botan.randombit.net/news.html"
    title: "Release Notes — Botan"
    publisher: "Botan"
    published: "2025-02-04"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "In TLS enable the hybrid x25519/ML-KEM-768 post quantum secure key exchange by default for clients and servers."
headline_scope: tls
scope_sources:
  - url: https://botan.randombit.net/news.html
    title: Botan 3.7.0 release notes
    published: 2025-02-04
    accessed: 2026-12-09
    quote: by default for clients and servers
    id: key-exchange-1
  - url: https://botan.randombit.net/handbook/api_ref/tls.html
    title: Botan TLS policies
    published: null
    accessed: 2026-12-09
    quote: HYBRID_X25519_ML_KEM_768 (“x25519/ML-KEM-768”)
    id: key-exchange-2
  - url: https://botan.randombit.net/news.html
    title: Botan 3.6.0 release notes
    published: null
    accessed: 2026-12-09
    quote: Add support for FIPS 204 ML-DSA
    id: signatures-1
scopes:
  - id: tls
    label: Botan TLS default group policy
    operation: tls
    plane: data
    applies_when: The Botan TLS release with hybrid groups enabled by default for clients and servers.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: The application must use Botan’s TLS stack with a policy permitting this group, and the peer must negotiate it. Classical groups remain available.
        basis: primary
        since_version: 3.7.0
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: server
        capability: key_exchange
        status: pq-default
        note: The application must use Botan’s TLS stack with a policy permitting this group, and the peer must negotiate it. Classical groups remain available.
        basis: primary
        since_version: 3.7.0
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: mldsa-api
    label: Botan ML-DSA primitive
    operation: signing
    plane: data
    applies_when: Botan enables hybrid key exchange in its default TLS client and server policy. Applications can also use its post-quantum signature APIs.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
    claims:
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Callers select the signature algorithm and use compatible keys. This rating covers the cryptographic APIs.
        basis: primary
        since_version: 3.6.0
        algorithm: ML-DSA and SLH-DSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: homebrew/ca-certificates
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/botan.json
    basis: declared
  - target: homebrew/sqlite
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/botan.json
    basis: declared
---

Botan 3.7+ enables hybrid ML-KEM TLS key exchange by default with compatible peers and policy. Its 3.6+ ML-DSA and SLH-DSA signature APIs require explicit algorithm and key selection. They do not imply TLS authentication.

## Official statements

- [Release Notes — Botan](<https://botan.randombit.net/news.html>) · 2025-02-04
