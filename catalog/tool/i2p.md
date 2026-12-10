---
schema_version: 3
description: I2P is a network for applications that communicate through private tunnels.
description_source: https://www.i2p.net/en/blog/2026/02/09/i2p-2.11.0-release/
latest_known_version: 2.13.0
latest_known_version_source: https://www.i2p.net/en/blog/2026/07/20/i2p-2.13.0-release/
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "i2p"
name: "I2P (Java router)"
kind: "software"
ecosystem: "tool"
vendor: "The Invisible Internet Project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: pq-default
  since_version: 2.11.0
  algorithm: Hybrid ML-KEM + X25519
  note: This covers the end-to-end ratchet when the destination supports it. Router transport and tunnel construction have separate rollout schedules. I2P 2.13.0 (2026-07-20) says post-quantum protection is now fully available on the NTCP2 transport; whether it is on by default there was not established.
  sources:
    - url: https://www.i2p.net/en/blog/2026/02/09/i2p-2.11.0-release/
      title: I2P 2.11.0 Release
      published: 2026-02-09
      accessed: 2026-12-09
      quote: Post-Quantum crypto is now enabled at the ratchet layer by default.
    - url: https://www.i2p.net/en/blog/2026/07/20/i2p-2.13.0-release/
      title: I2P 2.13.0 Release
      published: 2026-07-20
      accessed: 2026-12-09
      quote: Post-quantum protection is now fully available on the main transport (NTCP2), guarding against future “harvest now, decrypt later” attacks.
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The cited documentation establishes key exchange. Evidence for post-quantum signatures is insufficient."
  sources: []
summary: "I2P enables post-quantum key agreement for compatible destination-to-destination sessions at the ratchet layer."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "www.i2p.net"
statements:
  - url: "https://www.i2p.net/en/blog/2026/02/09/i2p-2.11.0-release/"
    title: "I2P 2.11.0 release"
    published: "2026-02-09"
    accessed: "2026-12-03"
    quote: "Post-Quantum crypto is now enabled at the ratchet layer by default."
    publisher: "I2P"
    kind: "release-notes"
headline_scope: messaging
scope_sources:
  - url: https://www.i2p.net/en/blog/2026/02/09/i2p-2.11.0-release/
    title: I2P 2.11.0 Release
    published: '2026-02-09'
    accessed: '2026-12-03'
    quote: Post-Quantum crypto is now enabled at the ratchet layer by default.
    id: key-exchange-1
scopes:
  - id: messaging
    label: I2P destination-to-destination ratchet
    operation: messaging
    plane: data
    applies_when: The I2P ratchet between compatible destinations. Router-to-router transport is separate.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: peer
        capability: key_exchange
        status: pq-default
        note: This covers the end-to-end ratchet when the destination supports it. Router transport and tunnel construction have separate rollout schedules.
        basis: primary
        since_version: 2.11.0
        algorithm: Hybrid ML-KEM + X25519
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - basis: declared
    constraint: "*"
    source: https://formulae.brew.sh/api/formula/i2p.json
    target: homebrew/java-service-wrapper
    usage: runtime
  - basis: declared
    constraint: "*"
    source: https://formulae.brew.sh/api/formula/i2p.json
    target: runtime/java
    usage: runtime
---

I2P enables post-quantum key agreement for compatible destination-to-destination sessions at the ratchet layer.

## Official statements

- [I2P 2.11.0 release](<https://www.i2p.net/en/blog/2026/02/09/i2p-2.11.0-release/>) · 2026-02-09
