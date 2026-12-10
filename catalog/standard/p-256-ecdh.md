---
schema_version: 3
description: P-256 ECDH uses the secp256r1 elliptic curve for Diffie–Hellman key agreement.
description_source: https://www.rfc-editor.org/rfc/rfc8422.html#section-5.1.1
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: P-256 ECDH uses the secp256r1 elliptic curve for Diffie–Hellman key agreement.
aliases: []
id: p-256-ecdh
name: P-256 ECDH
kind: algorithm
ecosystem: standard
vendor: IETF
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  algorithm: P-256 ECDH
  note: RFC 8422 assigns secp256r1 a TLS supported group identifier for elliptic-curve key exchange.
  since_version: null
  sources:
    - url: https://www.rfc-editor.org/rfc/rfc8422.html#section-5.1.1
      title: P-256 ECDH upstream source
      published: null
      accessed: 2026-12-10
      quote: secp256r1
signatures:
  status: not-applicable
  algorithm: null
  note: ""
  since_version: null
  sources: []
summary: This algorithm does not support post-quantum encryption.
last_verified: 2026-12-10
confidence: primary
dependencies:
  - target: standard/ecdh
    basis: declared
    phase: runtime
    usage: possible
    constraint: ECDH instantiated on the P-256 curve
    source: https://www.rfc-editor.org/rfc/rfc8422.html#section-5.1.1
---

P-256 ECDH uses the secp256r1 elliptic curve for Diffie–Hellman key agreement.
