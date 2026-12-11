---
schema_version: 3
description: Apple Watch pairs with an iPhone to share settings and data between the two devices.
description_source: https://www.apple.com/watch/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "watchos-iphone-pairing"
name: "Apple Watch and iPhone pairing"
kind: "os"
ecosystem: "os"
vendor: "Apple"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "watchOS 26 and iOS 26"
  algorithm: "ML-KEM-1024 + ECDH (pairing), ML-KEM-768 + ECDH (paired link)"
  note: "Both devices must meet the OS requirements. Apple documents different ML-KEM variants for the initial pairing and subsequent paired-device connections."
  sources:
    - url: "https://support.apple.com/en-ke/guide/security/secc7d85209d/web"
      title: "System security for watchOS"
      published: null
      accessed: "2026-12-03"
      quote: "ML-KEM-1024 is used to provided quantum security in addition to the security provided by elliptic-curve Diffie-Hellman."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "Ed25519 (exchanged device keys)"
  note: "The devices exchange classical Ed25519 public keys after pairing. Initial pairing authenticates using the watch’s visual secret or PIN-derived secret."
  sources:
    - url: "https://support.apple.com/en-ke/guide/security/secc7d85209d/web"
      title: "System security for watchOS"
      published: null
      accessed: "2026-12-03"
      quote: "each device generates random Ed25519 public-private key pairs"
summary: "Pairing an Apple Watch running watchOS 26 or later with an iPhone on iOS 26 or later uses hybrid key exchange automatically."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: device-pairing
scope_sources:
  - url: https://support.apple.com/en-ke/guide/security/secc7d85209d/web
    title: System security for watchOS
    published: null
    accessed: '2026-12-03'
    quote: ML-KEM-1024 is used to provided quantum security in addition to the security provided by elliptic-curve Diffie-Hellman.
    id: key-exchange-1
  - url: https://support.apple.com/en-ke/guide/security/secc7d85209d/web
    title: System security for watchOS
    published: null
    accessed: '2026-12-03'
    quote: each device generates random Ed25519 public-private key pairs
    id: signatures-1
scopes:
  - id: device-pairing
    label: Apple Watch and iPhone pairing
    operation: device-pairing
    plane: data
    applies_when: watchOS 26 or later paired with iOS 26 or later. The two devices are pairing peers.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: peer
        capability: key_exchange
        status: pq-default
        note: Both devices must meet the OS requirements. Apple documents different ML-KEM variants for the initial pairing and subsequent paired-device connections.
        basis: primary
        since_version: watchOS 26 and iOS 26
        algorithm: ML-KEM-1024 + ECDH (pairing), ML-KEM-768 + ECDH (paired link)
        source_refs:
          - key-exchange-1
      - role: peer
        capability: signatures
        status: not-pq
        note: The devices exchange classical Ed25519 public keys after pairing. Initial pairing authenticates using the watch’s visual secret or PIN-derived secret.
        basis: primary
        since_version: null
        algorithm: Ed25519 (exchanged device keys)
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: standard/ecdh
    constraint: Classical component of the hybrid pairing exchange.
    usage: possible
    basis: declared
    relationship: component
    scope: Classical component of the hybrid pairing exchange.
    source: https://support.apple.com/en-ke/guide/security/secc7d85209d/web
---

Pairing an Apple Watch running watchOS 26 or later with an iPhone on iOS 26 or later uses hybrid key exchange automatically.
