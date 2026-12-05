---
schema_version: 3
description: SimpleX is a messaging network and application for messages and calls.
description_source: https://simplex.chat/blog/20240426-simplex-legally-binding-transparency-v5-7-better-user-experience.html
latest_known_version: v7.1.5
latest_known_version_source: https://api.github.com/repos/simplex-chat/simplex-chat/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "simplex"
name: "SimpleX Chat"
kind: "app"
ecosystem: "messaging"
vendor: "SimpleX Chat"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "5.7"
  algorithm: "X448 + sntrup761 in the hybrid Double Ratchet"
  note: "Both clients need 5.7 or later for the documented default in direct chats. New compatible chats start with quantum-resistant encryption. Existing chats negotiate it after exchanging messages. The 5.6 release supported it as an option."
  sources:
    - url: "https://simplex.chat/blog/20240426-simplex-legally-binding-transparency-v5-7-better-user-experience.html"
      title: "SimpleX Chat 5.7 release announcement"
      published: "2024-04-26"
      accessed: "2026-12-03"
      quote: "Quantum resistant encryption will now be enabled by default in all direct chats."
    - url: "https://simplex.chat/blog/20240314-simplex-chat-v5-6-quantum-resistance-signal-double-ratchet-algorithm.html"
      title: "SimpleX Chat 5.6 beta and quantum-resistant Double Ratchet"
      published: "2024-03-14"
      accessed: "2026-12-03"
      quote: "all existing direct chats will be automatically upgraded when both contacts install v5.7."
    - url: "https://github.com/simplex-chat/simplexmq/blob/stable/protocol/agent-protocol.md"
      title: "SimpleX Messaging Agent protocol"
      published: null
      accessed: "2026-12-03"
      quote: "kemPublicKey = largeString ; sntrup761 public key"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "Ed25519 (relay commands)"
  note: "The relay protocol uses classical Ed25519 signatures for recipient and notifier commands. Sender relay commands can use deniable X25519 authentication."
  sources:
    - url: "https://github.com/simplex-chat/simplexmq/blob/stable/protocol/security.md"
      title: "SimpleX Network security"
      published: null
      accessed: "2026-12-03"
      quote: "Ed25519 signatures used for recipient commands and notifier commands."
summary: "SimpleX Chat defaults to hybrid encryption for direct chats when both clients run 5.7 or later."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "simplex.chat"
statements:
  - url: "https://simplex.chat/blog/20240426-simplex-legally-binding-transparency-v5-7-better-user-experience.html"
    title: "SimpleX network: legally binding transparency, v5.7 released with better calls and messages"
    publisher: "SimpleX Chat"
    published: "2024-04-26"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "Quantum resistant encryption will now be enabled by default in all direct chats."
headline_scope: messaging
scope_sources:
  - url: https://simplex.chat/blog/20240426-simplex-legally-binding-transparency-v5-7-better-user-experience.html
    title: SimpleX Chat 5.7 release announcement
    published: '2024-04-26'
    accessed: '2026-12-03'
    quote: Quantum resistant encryption will now be enabled by default in all direct chats.
    id: key-exchange-1
  - url: https://simplex.chat/blog/20240314-simplex-chat-v5-6-quantum-resistance-signal-double-ratchet-algorithm.html
    title: SimpleX Chat 5.6 beta and quantum-resistant Double Ratchet
    published: '2024-03-14'
    accessed: '2026-12-03'
    quote: all existing direct chats will be automatically upgraded when both contacts install v5.7.
    id: key-exchange-2
  - url: https://github.com/simplex-chat/simplexmq/blob/stable/protocol/agent-protocol.md
    title: SimpleX Messaging Agent protocol
    published: null
    accessed: '2026-12-03'
    quote: kemPublicKey = largeString ; sntrup761 public key
    id: key-exchange-3
  - url: https://github.com/simplex-chat/simplexmq/blob/stable/protocol/security.md
    title: SimpleX Network security
    published: null
    accessed: '2026-12-03'
    quote: Ed25519 signatures used for recipient commands and notifier commands.
    id: signatures-1
scopes:
  - id: messaging
    label: SimpleX direct-chat ratchet
    operation: messaging
    plane: data
    applies_when: Direct chats between two SimpleX 5.7 or later clients. Relay authentication is separate.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - signatures-1
    claims:
      - role: peer
        capability: key_exchange
        status: pq-default
        note: Both clients need 5.7 or later for the documented default in direct chats. New compatible chats start with quantum-resistant encryption. Existing
          chats negotiate it after exchanging messages. The 5.6 release supported it as an option.
        basis: primary
        since_version: '5.7'
        algorithm: X448 + sntrup761 in the hybrid Double Ratchet
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

SimpleX Chat defaults to hybrid encryption for direct chats when both clients run 5.7 or later.

This applies to direct chats between compatible SimpleX profiles. The app's [privacy guide](https://simplex.chat/docs/guide/privacy-security.html#end-to-end-encryption) describes the quantum-resistant encryption notice in direct chats. This assessment covers direct chat messages. Groups, channels, calls, file transfer, and mobile-to-desktop linking have separate scope.

## Official statements

- [SimpleX network: legally binding transparency, v5.7 released with better calls and messages](<https://simplex.chat/blog/20240426-simplex-legally-binding-transparency-v5-7-better-user-experience.html>) · 2024-04-26
