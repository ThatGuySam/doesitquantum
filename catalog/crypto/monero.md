---
schema_version: 3
description: Monero is a layer-1 blockchain for private payments.
description_source: https://github.com/monero-project/monero
latest_known_version: v0.18.5.5
latest_known_version_source: https://github.com/monero-project/monero/releases/tag/v0.18.5.5
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: monero
name: Monero
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  algorithm: Edwards25519 Diffie–Hellman-style derivation
  note: This rating covers output shared-key derivation. P2P and RPC transport are separate. Ordinary v0.18.5.5 node-to-node Levin traffic disables TLS, so that direct transport has no separate session key agreement.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/monero-project/monero/v0.18.5.5/src/crypto/crypto.cpp
      title: crypto.cpp
      published: null
      accessed: 2026-12-10
      quote: generate_key_derivation(const public_key &key1, const secret_key &key2
    - url: https://raw.githubusercontent.com/monero-project/monero/v0.18.5.5/src/crypto/crypto.cpp
      title: crypto.cpp
      published: null
      accessed: 2026-12-10
      quote: ge_scalarmult(&point2, &unwrap(key2), &point);
    - url: https://raw.githubusercontent.com/monero-project/monero/v0.18.5.5/src/p2p/net_node.inl
      title: Monero direct P2P setup
      published: null
      accessed: 2026-12-10
      quote: m_ssl_support = epee::net_utils::ssl_support_t::e_ssl_support_disabled;
signatures:
  status: not-pq
  algorithm: CLSAG over the Edwards25519 group
  note: The RingCT signing implementation constructs CLSAG ring signatures.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/monero-project/monero/v0.18.5.5/src/ringct/rctSigs.cpp
      title: rctSigs.cpp
      published: null
      accessed: 2026-12-10
      quote: clsag result = CLSAG_Gen(message, P, sk[0]
summary: The RingCT signing implementation constructs CLSAG ring signatures. This rating covers output shared-key derivation. P2P and RPC transport are separate. Ordinary v0.18.5.5 node-to-node Levin traffic disables TLS, so that direct transport has no separate session key agreement. Research Lab discussion proposes research into a fully post-quantum design.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/monero-project/monero
---

The RingCT signing implementation constructs CLSAG ring signatures. This rating covers output shared-key derivation. P2P and RPC transport are separate. Ordinary v0.18.5.5 node-to-node Levin traffic disables TLS, so that direct transport has no separate session key agreement. Research Lab discussion proposes research into a fully post-quantum design.

[Source repository](https://github.com/monero-project/monero) · [License](https://raw.githubusercontent.com/monero-project/monero/v0.18.5.5/LICENSE) (BSD-3-Clause with separately licensed components) · [Release v0.18.5.5](https://github.com/monero-project/monero/releases/tag/v0.18.5.5)

## Post-quantum work

- “we need to accelerate research for a fully post-quantum solution for Monero.” [Fully post-quantum Monero](https://api.github.com/repos/monero-project/research-lab/issues/167)
