---
schema_version: 1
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
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "Explicit API for signing."
  sources:
    - url: "https://raw.githubusercontent.com/google/boringssl/main/include/openssl/mldsa.h"
      title: "raw.githubusercontent.com/google/boringssl/main/include/openssl/mldsa.h"
      published: null
      accessed: "2026-12-03"
      quote: "OPENSSL_EXPORT int MLDSA65_sign("
summary: "Identify the application’s pinned BoringSSL revision and group preferences."
last_verified: "2026-12-03"
confidence: "primary"
---

Identify the application’s pinned BoringSSL revision and group preferences.
