---
schema_version: 3
description: BoringSSL is Google's fork of OpenSSL for use in its software.
description_source: https://boringssl.googlesource.com/boringssl/
latest_known_version: 0.20261208.0
latest_known_version_source: https://github.com/google/boringssl/releases.atom
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "boringssl"
name: "BoringSSL"
kind: "software"
ecosystem: "tool"
vendor: "Google"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "0.20260713.0"
  algorithm: "X25519MLKEM768"
  note: "Adjacent dated tags move the standalone default from X25519 to hybrid; Chrome used its own earlier group order."
  sources:
    - url: "https://raw.githubusercontent.com/google/boringssl/main/ssl/ssl_key_share.cc"
      title: "raw.githubusercontent.com/google/boringssl/main/ssl/ssl_key_share.cc"
      published: null
      accessed: "2026-12-03"
      quote: "kDefaultSupportedGroupIds[] = { SSL_GROUP_X25519_MLKEM768"
    - url: "https://raw.githubusercontent.com/google/boringssl/0.20260616.0/ssl/ssl_key_share.cc"
      title: "raw.githubusercontent.com/google/boringssl/0.20260616.0/ssl/ssl_key_share.cc"
      published: null
      accessed: "2026-12-03"
      quote: "kDefaultSupportedGroupIds[] = { SSL_GROUP_X25519,"
    - url: "https://raw.githubusercontent.com/google/boringssl/0.20260713.0/ssl/ssl_key_share.cc"
      title: "raw.githubusercontent.com/google/boringssl/0.20260713.0/ssl/ssl_key_share.cc"
      published: null
      accessed: "2026-12-03"
      quote: "kDefaultSupportedGroupIds[] = { SSL_GROUP_X25519_MLKEM768,"
signatures:
  requires:
    - api-call
  status: pq-opt-in
  since_version: null
  algorithm: ML-DSA
  note: The explicit ML-DSA API is available. In BoringSSL 0.20261208.0 the TLS peer-verification default lists ECDSA and RSA; the signing default also lists ML-DSA and Ed25519. Embedders can set their own preferences.
  sources:
    - url: https://raw.githubusercontent.com/google/boringssl/main/include/openssl/mldsa.h
      title: raw.githubusercontent.com/google/boringssl/main/include/openssl/mldsa.h
      published: null
      accessed: 2026-12-03
      quote: OPENSSL_EXPORT int MLDSA65_sign(
    - url: https://raw.githubusercontent.com/google/boringssl/0.20261208.0/ssl/extensions.cc
      title: BoringSSL pinned TLS verification defaults
      published: null
      accessed: 2026-12-10
      quote: kVerifySignatureAlgorithms[]
    - url: https://raw.githubusercontent.com/google/boringssl/0.20261208.0/ssl/extensions.cc
      title: BoringSSL pinned TLS signing defaults
      published: null
      accessed: 2026-12-10
      quote: kSignSignatureAlgorithms[]
summary: "Identify the application’s pinned BoringSSL revision and group preferences."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/google/boringssl/main/ssl/ssl_key_share.cc
    title: raw.githubusercontent.com/google/boringssl/main/ssl/ssl_key_share.cc
    published: null
    accessed: '2026-12-03'
    quote: kDefaultSupportedGroupIds[] = { SSL_GROUP_X25519_MLKEM768
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/google/boringssl/0.20260616.0/ssl/ssl_key_share.cc
    title: raw.githubusercontent.com/google/boringssl/0.20260616.0/ssl/ssl_key_share.cc
    published: null
    accessed: '2026-12-03'
    quote: kDefaultSupportedGroupIds[] = { SSL_GROUP_X25519,
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/google/boringssl/0.20260713.0/ssl/ssl_key_share.cc
    title: raw.githubusercontent.com/google/boringssl/0.20260713.0/ssl/ssl_key_share.cc
    published: null
    accessed: '2026-12-03'
    quote: kDefaultSupportedGroupIds[] = { SSL_GROUP_X25519_MLKEM768,
    id: key-exchange-3
  - url: https://raw.githubusercontent.com/google/boringssl/main/include/openssl/mldsa.h
    title: raw.githubusercontent.com/google/boringssl/main/include/openssl/mldsa.h
    published: null
    accessed: '2026-12-03'
    quote: OPENSSL_EXPORT int MLDSA65_sign(
    id: signatures-1
scopes:
  - id: tls
    label: Standalone BoringSSL default TLS groups
    operation: tls
    plane: data
    applies_when: The tagged upstream revision with hybrid preference, with the built-in list and a compatible peer.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: The documented revision puts the hybrid first in its default groups. Applications can supply their own groups or negotiate a classical fallback.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-3
      - role: server
        capability: key_exchange
        status: needs-info
        note: The documented revision puts the hybrid first in its default groups. Applications can supply their own groups or negotiate a classical fallback.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: mldsa-api
    label: BoringSSL ML-DSA primitive
    operation: signing
    plane: data
    applies_when: Identify the application’s pinned BoringSSL revision and group preferences.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - signatures-1
    claims:
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Explicit API for signing.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: standard/ecdh
    constraint: Classical standalone 0.20260616.0 baseline or explicit classical group selection.
    usage: possible
    basis: declared
    relationship: fallback
    scope: Classical standalone 0.20260616.0 baseline or explicit classical group selection.
    source: https://raw.githubusercontent.com/google/boringssl/0.20260616.0/ssl/ssl_key_share.cc
  - target: standard/x25519
    constraint: Classical standalone 0.20260616.0 baseline or explicit classical group selection.
    usage: possible
    basis: declared
    relationship: fallback
    scope: Classical standalone 0.20260616.0 baseline or explicit classical group selection.
    source: https://raw.githubusercontent.com/google/boringssl/0.20260616.0/ssl/ssl_key_share.cc
---

Identify the application’s pinned BoringSSL revision and group preferences.
