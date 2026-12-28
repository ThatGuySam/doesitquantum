---
schema_version: 3
description: libsodium is a library for encryption, authentication, and other cryptographic operations.
description_source: https://github.com/jedisct1/libsodium
latest_known_version: 1.0.22-RELEASE
latest_known_version_source: https://api.github.com/repos/jedisct1/libsodium/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "libsodium"
name: "libsodium"
kind: "software"
ecosystem: "tool"
vendor: "libsodium Project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "1.0.22"
  algorithm: "X-Wing, ML-KEM-768"
  note: "Select the new KEM API; the existing crypto_kx API uses X25519."
  sources:
    - url: "https://raw.githubusercontent.com/jedisct1/libsodium/master/ChangeLog"
      title: "raw.githubusercontent.com/jedisct1/libsodium/master/ChangeLog"
      published: null
      accessed: "2026-12-03"
      quote: "X-Wing, a hybrid KEM combining ML-KEM768 with X25519"
    - url: "https://doc.libsodium.org/doc/classical_cryptography/key_exchange"
      title: "doc.libsodium.org/key_exchange"
      published: null
      accessed: "2026-12-04"
      quote: "crypto_kx uses X25519 and is not post-quantum secure."
    - url: "https://raw.githubusercontent.com/jedisct1/libsodium/1.0.22-RELEASE/test/default/kem_xwing.c"
      title: "libsodium 1.0.22 X-Wing API test"
      published: null
      accessed: "2026-12-28"
      quote: "crypto_kem_xwing_enc(ct, ss_enc, pk)"
    - url: "https://raw.githubusercontent.com/jedisct1/libsodium/1.0.22-RELEASE/test/default/kem_mlkem768.c"
      title: "libsodium 1.0.22 ML-KEM-768 API test"
      published: null
      accessed: "2026-12-28"
      quote: "crypto_kem_mlkem768_enc(ct, ss_enc, pk)"
signatures:
  status: not-pq
  since_version: null
  algorithm: null
  note: The documented crypto_sign API uses Ed25519 or Ed25519ph.
  sources:
    - url: https://doc.libsodium.org/doc/classical_cryptography/public-key_signatures
      title: Public-key signatures | The Sodium crypto library (libsodium)
      published: null
      accessed: 2026-12-09
      quote: crypto_sign uses Ed25519. It is a classical signature scheme, not a post-quantum signature scheme.
    - url: https://doc.libsodium.org/doc/classical_cryptography/public-key_signatures
      title: Public-key signatures | The Sodium crypto library (libsodium)
      published: null
      accessed: 2026-12-09
      quote: This uses the Ed25519ph signature system
summary: "Changing the libsodium version alone does not change the crypto_kx wire protocol."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://raw.githubusercontent.com/jedisct1/libsodium/master/ChangeLog
    title: raw.githubusercontent.com/jedisct1/libsodium/master/ChangeLog
    published: null
    accessed: '2026-12-03'
    quote: X-Wing, a hybrid KEM combining ML-KEM768 with X25519
    id: key-exchange-1
  - url: https://doc.libsodium.org/doc/classical_cryptography/key_exchange
    title: doc.libsodium.org/key_exchange
    published: null
    accessed: '2026-12-04'
    quote: crypto_kx uses X25519 and is not post-quantum secure.
    id: key-exchange-2
  - url: https://doc.libsodium.org/doc/classical_cryptography/public-key_signatures
    title: Public-key signatures | The Sodium crypto library (libsodium)
    published: null
    accessed: '2026-12-07'
    quote: "`crypto_sign` uses Ed25519. It is a [classical signature scheme](https://libsodium.gitbook.io/doc/classical_cryptography.md), not a post-quantum signature scheme."
    id: signatures-1
  - url: https://doc.libsodium.org/doc/classical_cryptography/public-key_signatures
    title: Public-key signatures | The Sodium crypto library (libsodium)
    published: null
    accessed: '2026-12-03'
    quote: This uses the Ed25519ph signature system
    id: signatures-2
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/jedisct1/libsodium/1.0.22-RELEASE/test/default/kem_xwing.c"
    title: "libsodium 1.0.22 X-Wing API test"
    published: null
    accessed: "2026-12-28"
    quote: "crypto_kem_xwing_enc(ct, ss_enc, pk)"
  - id: "key-exchange-setup-2"
    url: "https://raw.githubusercontent.com/jedisct1/libsodium/1.0.22-RELEASE/test/default/kem_mlkem768.c"
    title: "libsodium 1.0.22 ML-KEM-768 API test"
    published: null
    accessed: "2026-12-28"
    quote: "crypto_kem_mlkem768_enc(ct, ss_enc, pk)"
scopes:
  - id: primitive-api
    label: libsodium X-Wing KEM and signature APIs
    operation: primitive-api
    plane: data
    applies_when: The separately chosen X-Wing KEM and Ed25519 signature APIs. The crypto_kx API retains its own exchange.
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
        note: Select the new KEM API; the existing crypto_kx API uses X25519.
        basis: primary
        since_version: 1.0.22
        algorithm: X-Wing, ML-KEM-768
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-setup
          - key-exchange-setup-2
      - role: local
        capability: signatures
        status: not-pq
        note: The documented crypto_sign API uses Ed25519 or Ed25519ph.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies: []
---

Changing the libsodium version alone does not change the crypto_kx wire protocol.
