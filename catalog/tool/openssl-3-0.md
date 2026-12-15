---
schema_version: 3
description: OpenSSL 3.0 implements the TLS library used by Debian 12 libssl3.
description_source: https://packages.debian.org/bookworm/libssl3
latest_known_version: "3.0.22"
latest_known_version_source: https://openssl-library.org/news/openssl-3.0-notes/
latest_known_version_checked: 2026-12-12
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: OpenSSL 3.0 implements the TLS library used by Debian 12 libssl3.
aliases: []
id: openssl-3-0
name: OpenSSL 3.0 TLS
kind: software
ecosystem: tool
vendor: OpenSSL Project
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  since_version: null
  algorithm: X25519, P-256, X448, P-521, P-384, FFDHE
  note: The built-in group list starts with X25519 and P-256. It also includes X448, P-521, P-384, FFDHE and identifiers for optional provider groups.
  sources:
    - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.0.22/ssl/t1_lib.c
      title: OpenSSL 3.0.22 default TLS supported groups
      published: null
      accessed: 2026-12-12
      quote: 29, /* X25519 (29) */
    - url: https://openssl-library.org/news/openssl-3.0-notes/
      title: "OpenSSL 3.0.22 release notes"
      published: null
      accessed: "2026-12-12"
      quote: "OpenSSL 3.0.22 is a security patch release."
signatures:
  status: not-pq
  since_version: null
  algorithm: ECDSA, Ed25519, Ed448, RSA-PSS
  note: The TLS 1.3 signature list includes ECDSA, Ed25519, Ed448 and RSA-PSS. Enabled schemes are filtered by policy, certificates, providers, protocol version and the peer.
  sources:
    - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.0.22/ssl/t1_lib.c
      title: OpenSSL 3.0.22 default TLS signature schemes
      published: null
      accessed: 2026-12-12
      quote: TLSEXT_SIGALG_rsa_pss_rsae_sha256,
summary: OpenSSL 3.0 offers X25519, P-256, X448, P-521, P-384 and finite-field Diffie–Hellman in its default group list. TLS 1.3 signatures include ECDSA, Ed25519, Ed448 and RSA-PSS subject to configuration, security policy, certificate and the peer.
last_verified: 2026-12-15
confidence: primary
upstream_url: https://www.openssl.org/
---

OpenSSL 3.0 offers X25519, P-256, X448, P-521, P-384 and finite-field Diffie–Hellman in its default group list. TLS 1.3 signatures include ECDSA, Ed25519, Ed448 and RSA-PSS subject to configuration, security policy, certificate and the peer.

The [OpenSSL release policy](https://openssl-library.org/policies/releasestrat/), accessed 2026-12-15, states “Versions 3.0, 1.1.1 and 1.0.2 are no longer supported.” The project offers extended support separately.
