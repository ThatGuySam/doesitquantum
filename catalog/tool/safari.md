---
schema_version: 3
description: Safari is Apple's web browser.
description_source: https://www.apple.com/safari/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "safari"
name: "Safari"
kind: "app"
ecosystem: "tool"
vendor: "Apple"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "The Safari default is inferred from Apple's OS defaults and its Safari rollout announcement."
  sources:
    - url: "https://support.apple.com/en-us/122756"
      title: "Prepare your network for quantum-secure encryption in TLS - Apple Support"
      published: null
      accessed: "2026-12-03"
      quote: "TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3"
    - url: "https://developer.apple.com/videos/play/wwdc2025/314/"
      title: "Get ahead with quantum-secure cryptography - WWDC25 - Videos - Apple Developer"
      published: null
      accessed: "2026-12-03"
      quote: "Safari, Weather, and Maps, are also rolling out support for quantum-secure encryption in TLS."
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Apple documents the hybrid ClientHello key share and the CryptoKit signing API. Neither specifies which TLS server-authentication signature algorithms stable Safari accepts, which certificate profiles work, or whether a setting is required.
  sources:
    - url: https://support.apple.com/en-us/122756
      title: Apple — Prepare your network for quantum-secure encryption in TLS
      published: null
      accessed: 2026-12-11
      quote: Servers can select X25519MLKEM768 if they support it
    - url: https://developer.apple.com/videos/play/wwdc2025/314/
      title: Apple WWDC25 — Get ahead with quantum-secure cryptography
      published: null
      accessed: 2026-12-11
      quote: CryptoKit now also supports ML-DSA as a signature API.
summary: Apple names Safari in its rollout and documents hybrid TLS 1.3 by default on iOS 26, iPadOS 26, macOS Tahoe 26 and visionOS 26. Negotiation depends on the server. Post-quantum authentication remains unverified.
last_verified: 2026-12-11
confidence: "primary"
statement_hosts:
  - "support.apple.com"
  - "developer.apple.com"
statements:
  - url: "https://support.apple.com/en-us/122756"
    title: "Prepare your network for quantum-secure encryption in TLS - Apple Support"
    publisher: "Apple"
    published: "2026-06-18"
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "In iOS 26, iPadOS 26, macOS Tahoe 26, and visionOS 26, TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3."
  - url: "https://developer.apple.com/videos/play/wwdc2025/314/"
    title: "Get ahead with quantum-secure cryptography"
    published: null
    accessed: "2026-12-03"
    quote: "Apple built-in apps that handle sensitive user data, such as Safari, Weather, and Maps, are also rolling out support for quantum-secure encryption in TLS."
    publisher: "Apple"
    kind: "announcement"
headline_scope: outbound-https
scope_sources:
  - id: apple-platform-default
    url: https://support.apple.com/en-us/122756
    title: Prepare your network for quantum-secure encryption in TLS - Apple Support
    quote: TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3
    published: null
    accessed: 2026-12-03
  - id: safari-rollout
    url: https://developer.apple.com/videos/play/wwdc2025/314/
    title: Get ahead with quantum-secure cryptography - WWDC25 - Videos - Apple Developer
    quote: Safari, Weather, and Maps, are also rolling out support for quantum-secure encryption in TLS.
    published: null
    accessed: 2026-12-03
scopes:
  - id: outbound-https
    label: Outbound HTTPS
    operation: tls
    plane: data
    applies_when: Safari on Apple’s documented OS 26 releases with a compatible TLS 1.3 peer.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - apple-platform-default
      - safari-rollout
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - apple-platform-default
          - safari-rollout
        note: Apple lists Safari in the rollout and says these operating systems automatically advertise hybrid TLS 1.3 key exchange.
        since_version: null
        algorithm: X25519MLKEM768
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Apple names Safari in its rollout and documents hybrid TLS 1.3 by default on iOS 26, iPadOS 26, macOS Tahoe 26 and visionOS 26. Negotiation depends on the server. Post-quantum authentication remains unverified.

## Official statements

- [Prepare your network for quantum-secure encryption in TLS - Apple Support](<https://support.apple.com/en-us/122756>) · 2026-06-18
- [Get ahead with quantum-secure cryptography](<https://developer.apple.com/videos/play/wwdc2025/314/>) · read 2026-12-03
