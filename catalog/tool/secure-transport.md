---
schema_version: 3
description: Secure Transport is Apple's older system API for TLS connections.
description_source: https://developer.apple.com/videos/play/wwdc2025/314/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "secure-transport"
name: "Secure Transport"
kind: "software"
ecosystem: "tool"
vendor: "Apple"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: not-pq
  since_version: null
  algorithm: ECDH
  note: Apple’s legacy Secure Transport source lists ECDHE suites. The enabled suite list, TLS version and peer determine whether ECDHE is negotiated.
  sources:
    - url: https://developer.apple.com/videos/play/wwdc2025/314/
      title: Get ahead with quantum-secure cryptography - WWDC25 - Videos - Apple Developer
      published: null
      accessed: 2026-12-31
      quote: You should migrate away from legacy Networking APIs, such as Secure Transport, as these will not support quantum-secure TLS.
    - url: https://raw.githubusercontent.com/apple-oss-distributions/Security/main/OSX/libsecurity_ssl/lib/sslCipherSpecs.c
      title: Apple Secure Transport ECDHE cipher suite
      published: null
      accessed: 2026-12-10
      quote: TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256
    - url: https://developer.apple.com/videos/play/wwdc2025/314/
      title: Apple WWDC25 networking migration guidance
      published: null
      accessed: 2026-12-31
      quote: "This is a great opportunity to migrate to URLSession, or to back your networking stack with Network.framework."
signatures:
  status: not-pq
  since_version: null
  algorithm: ECDSA, RSA
  note: Apple’s legacy Secure Transport implementation lists ECDHE suites using ECDSA or RSA authentication. The enabled suite, peer and certificate determine the signature.
  sources:
    - url: https://raw.githubusercontent.com/apple-oss-distributions/Security/main/OSX/libsecurity_ssl/lib/sslCipherSpecs.c
      title: Apple Secure Transport ECDSA cipher suite
      published: null
      accessed: 2026-12-10
      quote: TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256
    - url: https://raw.githubusercontent.com/apple-oss-distributions/Security/main/OSX/libsecurity_ssl/lib/sslCipherSpecs.c
      title: Apple Secure Transport RSA cipher suite
      published: null
      accessed: 2026-12-10
      quote: TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256
summary: "Migrate legacy Secure Transport clients to Network.framework or URLSession."
last_verified: "2026-12-31"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://developer.apple.com/videos/play/wwdc2025/314/
    title: Get ahead with quantum-secure cryptography - WWDC25 - Videos - Apple Developer
    published: null
    accessed: '2026-12-31'
    quote: You should migrate away from legacy Networking APIs, such as Secure Transport, as these will not support quantum-secure TLS.
    id: key-exchange-1
scopes:
  - id: tls
    label: Apple legacy Secure Transport TLS
    operation: tls
    plane: data
    applies_when: Apps using Secure Transport rather than Apple’s modern system networking APIs.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: client
        capability: key_exchange
        status: not-pq
        note: Apple directs callers to its modern networking APIs for PQ TLS.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: server
        capability: key_exchange
        status: not-pq
        note: Apple directs callers to its modern networking APIs for PQ TLS.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Migrate legacy Secure Transport clients to Network.framework or URLSession.

[Apple’s Secure Transport documentation](https://developer.apple.com/documentation/security/secure-transport.md), accessed 2026-12-23, lists “Transport Layer Security (TLS) versions 1.0 through 1.2”.
