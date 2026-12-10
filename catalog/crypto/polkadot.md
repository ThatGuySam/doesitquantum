---
schema_version: 3
description: Polkadot is a relay-chain network that coordinates parachain consensus.
description_source: https://github.com/paritytech/polkadot-sdk
latest_known_version: polkadot-stable2611
latest_known_version_source: https://github.com/paritytech/polkadot-sdk/releases/tag/polkadot-stable2611
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: polkadot
name: Polkadot
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  algorithm: X25519 (libp2p Noise)
  note: Substrate peer transport configures Noise authentication, whose handshake uses 25519 DH.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/paritytech/polkadot-sdk/polkadot-stable2611/substrate/client/network/src/transport.rs
      title: transport.rs
      published: null
      accessed: 2026-12-10
      quote: noise::Config::new(&keypair)
    - url: https://raw.githubusercontent.com/libp2p/specs/master/noise/README.md
      title: README.md
      published: null
      accessed: 2026-12-10
      quote: Noise_XX_25519_ChaChaPoly_SHA256
signatures:
  status: not-pq
  algorithm: Ed25519, Sr25519, and ECDSA
  note: The current Substrate MultiSignature enum enumerates classical account signature types.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/paritytech/polkadot-sdk/polkadot-stable2611/substrate/primitives/runtime/src/lib.rs
      title: lib.rs
      published: null
      accessed: 2026-12-10
      quote: Ed25519(ed25519::Signature)
    - url: https://raw.githubusercontent.com/paritytech/polkadot-sdk/polkadot-stable2611/substrate/primitives/runtime/src/lib.rs
      title: lib.rs
      published: null
      accessed: 2026-12-10
      quote: Sr25519(sr25519::Signature)
    - url: https://raw.githubusercontent.com/paritytech/polkadot-sdk/polkadot-stable2611/substrate/primitives/runtime/src/lib.rs
      title: lib.rs
      published: null
      accessed: 2026-12-10
      quote: Ecdsa(ecdsa::Signature)
summary: The current Substrate MultiSignature enum enumerates classical account signature types. Substrate peer transport configures Noise authentication, whose handshake uses 25519 DH. Fellowship draft RFC covers hash-based and hybrid accounts.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/paritytech/polkadot-sdk
---

The current Substrate MultiSignature enum enumerates classical account signature types. Substrate peer transport configures Noise authentication, whose handshake uses 25519 DH. Fellowship draft RFC covers hash-based and hybrid accounts.

[Source repository](https://github.com/paritytech/polkadot-sdk) · [License](https://raw.githubusercontent.com/paritytech/polkadot-sdk/polkadot-stable2611/polkadot/LICENSE) (GPL-3.0 for the relay-chain node; SDK components carry separate GPL/Apache licenses) · [Release polkadot-stable2611](https://github.com/paritytech/polkadot-sdk/releases/tag/polkadot-stable2611)

## Post-quantum work

- “Hash-based and hybrid post-quantum accounts (DRAFT)” [Hash-based and hybrid post-quantum accounts (DRAFT)](https://api.github.com/repos/polkadot-fellows/RFCs/pulls/165)
