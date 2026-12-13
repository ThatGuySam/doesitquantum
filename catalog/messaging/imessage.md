---
schema_version: 3
description: iMessage is Apple's service for sending messages between devices.
description_source: https://security.apple.com/blog/imessage-pq3/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "imessage"
name: "iMessage"
kind: "app"
ecosystem: "messaging"
vendor: "Apple"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "iOS 17.4 / iPadOS 17.4 / macOS 14.4 / watchOS 10.4"
  algorithm: "PQ3 (P-256 ECDH + Kyber-1024 at setup; Kyber-768 for periodic rekeying)"
  note: "PQ3 runs automatically for compatible iMessage device pairs. Full coverage requires PQ3 support on each device that sends or receives a copy, including the sender’s other registered devices. The post-quantum rekey is periodic: about every 50 messages and at least once every 7 days at launch. Apple's 2024 announcement compares PQ3 with Signal as it was then; Signal added its own post-quantum ratchet in October 2025, so see the Signal entry for its current state."
  sources:
    - url: "https://help.apple.com/pdf/security/en_US/apple-platform-security-guide.pdf#page=87"
      title: "Apple Platform Security – Quantum-secure cryptography"
      published: null
      accessed: "2026-12-03"
      quote: "Apple deployed iMessage PQ3 in iOS 17.4, iPadOS 17.4, macOS 14.4, and watchOS 10.4"
    - url: "https://security.apple.com/blog/imessage-pq3/"
      title: "iMessage with PQ3"
      published: "2024-02-21"
      accessed: "2026-12-03"
      quote: "pair-wise sessions established between the sending device and each receiving device"
    - url: "https://support.apple.com/en-gb/105087"
      title: "If your iPhone messages are green"
      published: "2026-06-24"
      accessed: "2026-12-03"
      quote: "RCS or MMS/SMS instead of iMessage"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "ECDSA P-256"
  note: "Device authentication keys sign prekey bundles and individual messages. Contact Key Verification account keys also use classical cryptography."
  sources:
    - url: "https://security.apple.com/blog/imessage-pq3/"
      title: "iMessage with PQ3"
      published: "2024-02-21"
      accessed: "2026-12-03"
      quote: "Each message is individually signed with ECDSA"
summary: "Compatible iMessage device pairs use PQ3 for initial key establishment and periodic rekeying. Message authentication is classical."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "security.apple.com"
statements:
  - url: "https://security.apple.com/blog/imessage-pq3/"
    title: "iMessage with PQ3: The new state of the art in quantum-secure messaging at scale - Apple Security Research"
    publisher: "Apple"
    published: "2024-02-21"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "PQ3 employs a hybrid design that combines Elliptic Curve cryptography with post-quantum encryption both during the initial key establishment and during rekeying."
headline_scope: pq3-device-pair
scope_sources:
  - id: pq3-device-pairs
    url: https://security.apple.com/blog/imessage-pq3/
    title: iMessage with PQ3
    quote: pair-wise sessions established between the sending device and each receiving device
    published: 2024-02-21
    accessed: 2026-12-03
  - id: pq3-rollout
    url: https://help.apple.com/pdf/security/en_US/apple-platform-security-guide.pdf#page=87
    title: Apple Platform Security · Quantum-secure cryptography
    quote: Apple deployed iMessage PQ3 in iOS 17.4, iPadOS 17.4, macOS 14.4, and watchOS 10.4
    published: null
    accessed: 2026-12-13
  - id: pq3-hybrid
    url: https://security.apple.com/blog/imessage-pq3/
    title: iMessage with PQ3
    quote: PQ3 employs a hybrid design that combines Elliptic Curve cryptography with post-quantum encryption both during the initial key establishment and during rekeying.
    published: 2024-02-21
    accessed: 2026-12-13
  - id: pq3-rekey
    url: https://security.apple.com/blog/imessage-pq3/
    title: iMessage with PQ3
    quote: the post-quantum ratchet is performed approximately every 50 messages
    published: 2024-02-21
    accessed: 2026-12-13
  - id: pq3-authentication
    url: https://security.apple.com/blog/imessage-pq3/
    title: Apple Security Research · PQ3 authentication
    quote: Each message is individually signed with ECDSA
    published: 2024-02-21
    accessed: 2026-12-03
scopes:
  - id: pq3-device-pair
    label: PQ3 device pair
    operation: peer-session
    plane: data
    applies_when: Each sender and receiver device in the pair supports PQ3.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - pq3-device-pairs
    claims:
      - role: peer
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - pq3-device-pairs
          - pq3-rollout
          - pq3-hybrid
          - pq3-rekey
        note: Apple establishes a separate PQ3 session with each compatible receiving device.
        since_version: iOS 17.4 / iPadOS 17.4 / macOS 14.4 / watchOS 10.4
        algorithm: PQ3 (P-256 ECDH + Kyber-1024 at setup; Kyber-768 for periodic rekeying)
      - role: peer
        capability: signatures
        status: not-pq
        basis: primary
        source_refs:
          - pq3-authentication
        note: Each message in the PQ3 session carries a classical ECDSA device signature.
        since_version: null
        algorithm: ECDSA P-256
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: standard/ecdh
    constraint: Classical ECDH component of PQ3 establishment and ratcheting.
    usage: possible
    basis: declared
    relationship: component
    scope: Classical ECDH component of PQ3 establishment and ratcheting.
    source: https://security.apple.com/blog/imessage-pq3/
---

Compatible iMessage device pairs use PQ3 for initial key establishment and periodic rekeying. Message authentication is classical.

PQ3 applies to iMessage sessions. SMS, MMS, RCS, Messages for Business, iCloud backups, and system HTTPS are outside this assessment.

## Official statements

- [iMessage with PQ3: The new state of the art in quantum-secure messaging at scale - Apple Security Research](<https://security.apple.com/blog/imessage-pq3/>) · 2024-02-21
