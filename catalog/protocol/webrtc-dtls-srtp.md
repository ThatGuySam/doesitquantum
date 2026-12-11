---
schema_version: 3
description: The WebRTC media keying baseline uses DTLS to establish the SRTP keys.
description_source: https://www.rfc-editor.org/rfc/rfc8827.html#section-6.5
latest_known_version: null
latest_known_version_source: https://www.rfc-editor.org/rfc/rfc8827.html#section-6.5
latest_known_version_checked: 2026-12-11
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: direct
  phase: runtime
  reason: The WebRTC DTLS media handshake uses public-key key exchange.
aliases: []
id: webrtc-dtls-srtp
name: WebRTC DTLS-SRTP (RFC 8827 baseline)
kind: protocol
ecosystem: protocol
vendor: IETF
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  algorithm: P-256 ECDHE
  since_version: null
  note: The RFC 8827 interoperability baseline specifies classical P-256 ECDHE. Implementations may negotiate additional suites.
  sources:
    - url: https://www.rfc-editor.org/rfc/rfc8827.html#section-6.5
      title: RFC 8827, WebRTC Security Architecture
      published: null
      accessed: 2026-12-11
      quote: All implementations MUST support DTLS 1.2 with the TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256 cipher suite
signatures:
  status: unknown
  algorithm: null
  since_version: null
  note: ""
  sources: []
summary: The RFC 8827 DTLS 1.2 interoperability baseline uses classical ECDHE on P-256.
last_verified: 2026-12-11
confidence: primary
dependencies:
  - target: standard/ecdh
    constraint: P-256 ephemeral ECDH in the RFC 8827 DTLS 1.2 baseline
    basis: declared
    usage: runtime
    source: https://www.rfc-editor.org/rfc/rfc8827.html#section-6.5
---

The RFC 8827 DTLS 1.2 interoperability baseline uses classical ECDHE on P-256.
