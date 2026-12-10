---
schema_version: 3
description: i2pd is a C++ implementation of an I2P network router.
description_source: https://github.com/PurpleI2P/i2pd/releases/tag/2.58.0
latest_known_version: 3.0.0.1
latest_known_version_source: https://github.com/PurpleI2P/i2pd/releases.atom
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "i2pd"
name: "i2pd (C++ I2P router)"
kind: "software"
ecosystem: "tool"
vendor: "PurpleI2P"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "2.58.0"
  algorithm: "ML-KEM-768 + X25519"
  note: "The tunnel configuration includes both hybrid and classical destination encryption types. The peer and local crypto backend determine which can be used."
  sources:
    - url: "https://github.com/PurpleI2P/i2pd/releases/tag/2.58.0"
      title: "i2pd 2.58.0 release"
      published: "2025-09-08"
      accessed: "2026-12-03"
      quote: "Post-quantum end-to-end crypto(ML-KEM-512, ML-KEM-768, ML-KEM-1024) support if OpenSSL >= 3.5.0. Enable it by default"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "Ed25519"
  note: "The documented default signature type for these tunnel destinations is Ed25519."
  sources:
    - url: "https://docs.i2pd.website/en/latest/user-guide/tunnels/"
      title: "I2P tunnels configuration"
      published: null
      accessed: "2026-12-03"
      quote: "ED25519-SHA512"
summary: "i2pd enables hybrid end-to-end encryption between compatible I2P destinations in builds linked with OpenSSL 3.5.0 or later."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: messaging
scope_sources:
  - url: https://github.com/PurpleI2P/i2pd/releases/tag/2.58.0
    title: i2pd 2.58.0 release
    published: '2025-09-08'
    accessed: '2026-12-03'
    quote: Post-quantum end-to-end crypto(ML-KEM-512, ML-KEM-768, ML-KEM-1024) support if OpenSSL >= 3.5.0. Enable it by default
    id: key-exchange-1
  - url: https://docs.i2pd.website/en/latest/user-guide/tunnels/
    title: I2P tunnels configuration
    published: null
    accessed: '2026-12-03'
    quote: ED25519-SHA512
    id: signatures-1
scopes:
  - id: messaging
    label: i2pd destination-to-destination ratchet
    operation: messaging
    plane: data
    applies_when: i2pd linked to OpenSSL 3.5.0 or later, with a compatible I2P destination.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: peer
        capability: key_exchange
        status: pq-default
        note: The tunnel configuration includes both hybrid and classical destination encryption types. The peer and local crypto backend determine which can be used.
        basis: primary
        since_version: 2.58.0
        algorithm: ML-KEM-768 + X25519
        source_refs:
          - key-exchange-1
      - role: peer
        capability: signatures
        status: not-pq
        note: The documented default signature type for these tunnel destinations is Ed25519.
        basis: primary
        since_version: null
        algorithm: Ed25519
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: peer
        capability: key_exchange
        group: openssl
        target: tool/openssl
        version_constraint: OpenSSL 3.5.0 or later
        applies_when: i2pd linked to OpenSSL 3.5.0 or later, with a compatible I2P destination.
        feature: Ratchet ML-KEM implementation
        source_refs:
          - key-exchange-1
        selection: selected
        evaluation:
          status: unresolved
          note: The documented build relies on OpenSSL for the listed ML-KEM primitives.
dependencies:
  - target: homebrew/boost
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/i2pd.json
    basis: declared
  - target: homebrew/miniupnpc
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/i2pd.json
    basis: declared
  - target: tool/openssl
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/i2pd.json
    basis: declared
---

i2pd enables hybrid end-to-end encryption between compatible I2P destinations in builds linked with OpenSSL 3.5.0 or later.
