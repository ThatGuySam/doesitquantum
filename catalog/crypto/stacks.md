---
schema_version: 3
description: Stacks is a Bitcoin-linked blockchain that runs Clarity smart contracts.
description_source: https://github.com/stacks-network/stacks-core
latest_known_version: 4.1.0
latest_known_version_source: https://github.com/stacks-network/stacks-core/releases/tag/4.1.0
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: stacks
name: Stacks
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: unknown
  algorithm: null
  note: The reviewed P2P implementation defines its own handshake. A deployed key-agreement scheme was unresolved.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/stacks-network/stacks-core/4.1.0/stackslib/src/net/connection.rs
      title: connection.rs
      published: null
      accessed: 2026-12-10
      quote: how long before a peer must send a handshake
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: Stacks normal software signing uses recoverable ECDSA. Clarity can independently verify application-layer one-time signatures.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/stacks-network/stacks-core/4.1.0/stacks-common/src/util/secp256k1/native.rs
      title: native.rs
      published: null
      accessed: 2026-12-10
      quote: ctx.sign_ecdsa_recoverable(&msg, &self.key)
summary: Stacks normal software signing uses recoverable ECDSA. Clarity can independently verify application-layer one-time signatures. The reviewed P2P implementation defines its own handshake. A deployed key-agreement scheme was unresolved. Stacks Labs demonstrated a Lamport one-time signature in a mainnet sBTC experiment.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/stacks-network/stacks-core
---

Stacks normal software signing uses recoverable ECDSA. Clarity can independently verify application-layer one-time signatures. The reviewed P2P implementation defines its own handshake. A deployed key-agreement scheme was unresolved. Stacks Labs demonstrated a Lamport one-time signature in a mainnet sBTC experiment.

[Source repository](https://github.com/stacks-network/stacks-core) · [License](https://raw.githubusercontent.com/stacks-network/stacks-core/4.1.0/LICENSE) (GPL-3.0) · [Release 4.1.0](https://github.com/stacks-network/stacks-core/releases/tag/4.1.0)

## Post-quantum work

- “using a Lamport one-time signature” [the-first-post-quantum-sbtc-transfer-on-stacks-mainnet](https://www.stacks.co/blog/the-first-post-quantum-sbtc-transfer-on-stacks-mainnet)
