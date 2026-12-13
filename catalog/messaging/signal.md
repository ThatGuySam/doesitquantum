---
schema_version: 3
description: Signal is an application for private messages and calls.
description_source: https://signal.org/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "signal"
name: "Signal Messenger"
kind: "app"
ecosystem: "messaging"
vendor: "Signal"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "PQXDH (X25519 + CRYSTALS-Kyber-1024); Triple Ratchet (SPQR with ML-KEM-768)"
  note: "One-to-one message sessions use PQXDH with compatible clients. Both accounts need PQXDH support on every device, including the registered primary phone and linked devices. SPQR adds ongoing post-quantum rekeying. It was negotiated at first; since libsignal 0.92.0 every newly initiated session must use it. Sessions created before that can remain without SPQR until they are replaced. Comparisons with other messengers date quickly: Apple's February 2024 PQ3 announcement placed Signal at its Level 2 because PQXDH covered only the initial key establishment, and Signal announced SPQR in October 2025. Apple's levels are its own scale, and this catalog does not assign one to Signal. See the iMessage entry for PQ3."
  sources:
    - url: "https://signal.org/blog/pqxdh/"
      title: "Quantum Resistance and the Signal Protocol"
      published: "2023-09-19"
      accessed: "2026-12-03"
      quote: "in use for chats initiated after both sides of the chat are using the latest Signal software."
    - url: "https://support.signal.org/hc/en-us/articles/8997185514138-Re-connect-your-primary-device-to-continue-using-Signal-Desktop"
      title: "Re-connect your primary device to continue using Signal Desktop"
      published: null
      accessed: "2026-12-03"
      quote: "For your Signal account to support PQXDH, all of the individual devices linked to your account must support PQXDH."
    - url: "https://signal.org/blog/spqr/"
      title: "Signal Protocol and Post-Quantum Ratchets"
      published: "2025-10-02"
      accessed: "2026-12-03"
      quote: "After that first back-and-forth, SPQR is locked in and used for the remainder of the session."
    - url: "https://security.apple.com/blog/imessage-pq3/"
      title: "iMessage with PQ3: The new state of the art in quantum-secure messaging at scale"
      published: "2024-02-21"
      accessed: "2026-12-13"
      quote: "elevated Signal from Level 1 to Level 2 security"
    - id: libsignal-spqr-forced
      url: "https://raw.githubusercontent.com/signalapp/libsignal/v0.92.0/RELEASE_NOTES.md"
      title: "libsignal v0.92.0 · RELEASE_NOTES.md"
      published: null
      accessed: "2026-12-13"
      quote: "Force use of SPQR v1 for all newly initiated sessions."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "XEdDSA (Curve25519)"
  note: "PQXDH signs prekeys with the classical identity key. Mutual authentication also relies on elliptic-curve Diffie-Hellman."
  sources:
    - url: "https://signal.org/docs/specifications/pqxdh/"
      title: "The PQXDH Key Agreement Protocol"
      published: null
      accessed: "2026-12-03"
      quote: "Authentication in PQXDH is not quantum-secure."
summary: "Signal sets up one-to-one message sessions with PQXDH, and current clients require the SPQR post-quantum ratchet on every new session. This covers the encryption of messages in transit between devices. It does not cover what a device stores afterwards, such as message history, notification previews or backups."
last_verified: "2026-12-13"
confidence: "primary"
statement_hosts:
  - "signal.org"
statements:
  - url: "https://signal.org/blog/spqr/"
    title: "Signal Protocol and Post-Quantum Ratchets"
    publisher: "Signal"
    published: "2025-10-02"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "Signal is rolling out a new version of the Signal Protocol with the Triple Ratchet."
headline_scope: peer-chat
scope_sources:
  - id: pqxdh-rollout
    url: https://signal.org/blog/pqxdh/
    title: Quantum Resistance and the Signal Protocol
    quote: in use for chats initiated after both sides of the chat are using the latest Signal software.
    published: 2023-09-19
    accessed: 2026-12-03
  - id: pqxdh-authentication
    url: https://signal.org/docs/specifications/pqxdh/#authentication
    title: Signal · PQXDH authentication
    quote: Authentication in PQXDH is not quantum-secure.
    published: null
    accessed: 2026-12-03
  - id: libsignal-clients
    url: https://raw.githubusercontent.com/signalapp/libsignal/v0.108.8/README.md
    title: libsignal v0.108.8 · README
    quote: libsignal contains platform-agnostic APIs used by the official Signal clients and servers
    published: null
    accessed: 2026-12-13
  - id: desktop-libsignal-pin
    url: https://raw.githubusercontent.com/signalapp/Signal-Desktop/v8.38.0/package.json
    title: Signal Desktop v8.38.0 · package.json
    quote: '"@signalapp/libsignal-client": "0.108.8"'
    published: null
    accessed: 2026-12-13
  - id: android-libsignal-pin
    url: https://raw.githubusercontent.com/signalapp/Signal-Android/v8.38.4/gradle/libs.versions.toml
    title: Signal Android v8.38.4 · gradle/libs.versions.toml
    quote: libsignal-client = "0.108.8"
    published: null
    accessed: 2026-12-13
  - id: ios-libsignal-pin
    url: https://raw.githubusercontent.com/signalapp/Signal-iOS/8.40.0.2057/Signal.xcworkspace/xcshareddata/swiftpm/Package.resolved
    title: Signal iOS 8.40.0.2057 · Package.resolved
    quote: '"version" : "0.108.8"'
    published: null
    accessed: 2026-12-13
scopes:
  - id: peer-chat
    label: One-to-one chat
    operation: peer-session
    plane: data
    applies_when: Both sides use Signal clients that support PQXDH.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - pqxdh-rollout
    claims:
      - role: peer
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - pqxdh-rollout
        note: Compatible Signal devices use PQXDH to establish new one-to-one sessions.
        since_version: null
        algorithm: PQXDH (X25519 + CRYSTALS-Kyber-1024); Triple Ratchet (SPQR with ML-KEM-768)
      - role: peer
        capability: signatures
        status: not-pq
        basis: primary
        source_refs:
          - pqxdh-authentication
        note: The PQXDH authentication step still relies on classical public keys.
        since_version: null
        algorithm: XEdDSA (Curve25519)
    dependency_review:
      key_exchange:
        status: complete
        note: Signal's own libsignal library performs the PQXDH handshake and the SPQR ratchet in the official clients.
        source_refs:
          - libsignal-clients
          - desktop-libsignal-pin
          - android-libsignal-pin
          - ios-libsignal-pin
      signatures: unreviewed
    requirements:
      - id: libsignal
        role: peer
        capability: key_exchange
        group: libsignal
        target: tool/libsignal
        version_constraint: The libsignal release bundled with the Signal client
        applies_when: Both sides use Signal clients that support PQXDH.
        feature: Signal Protocol session setup (PQXDH and SPQR)
        source_refs:
          - libsignal-clients
          - desktop-libsignal-pin
        selection: selected
        evaluation:
          status: met
          bound_version: 0.108.8 in Signal Desktop 8.38.0, Android 8.38.4 and iOS 8.40.0.2057
          note: libsignal performs the PQXDH handshake and requires a Kyber prekey in each prekey bundle. The latest stable Android (8.38.4) and iOS (8.40.0.2057) releases also pin libsignal 0.108.8.
          source_refs:
            - desktop-libsignal-pin
            - tool/libsignal#ls-pqxdh
            - tool/libsignal#ls-kyber-required
dependencies:
  - target: tool/libsignal
    constraint: "libsignal 0.108.8 in Signal Desktop 8.38.0, Android 8.38.4 and iOS 8.40.0.2057"
    usage: runtime
    basis: declared
    phase: runtime
    source: https://raw.githubusercontent.com/signalapp/Signal-Desktop/v8.38.0/package.json
  - target: standard/x25519
    constraint: Classical component of the PQXDH initial session exchange.
    usage: possible
    basis: declared
    relationship: component
    scope: Classical component of the PQXDH initial session exchange.
    source: https://signal.org/blog/pqxdh/
---

Signal sets up one-to-one message sessions with PQXDH, and current clients require the SPQR post-quantum ratchet on every new session. This covers the encryption of messages in transit between devices. It does not cover what a device stores afterwards, such as message history, notification previews or backups.

Update the primary phone and every linked device on both accounts. Signal documents rollout by client compatibility without a shared numeric minimum across Android, iOS, and Desktop. SPQR was optional when announced in October 2025. libsignal 0.92.0 made it mandatory for new sessions, and Signal has said it will later archive older sessions that lack it. Coverage here is for one-to-one messages. Group messaging, calls, backups, notification content kept on a device, and transport TLS are outside this assessment.

## Official statements

- [Signal Protocol and Post-Quantum Ratchets](<https://signal.org/blog/spqr/>) · 2025-10-02
