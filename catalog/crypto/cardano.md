---
schema_version: 3
description: Cardano is a proof-of-stake blockchain that uses the Ouroboros protocol.
description_source: https://github.com/IntersectMBO/cardano-node
latest_known_version: 11.1.3
latest_known_version_source: https://github.com/IntersectMBO/cardano-node/releases/tag/11.1.3
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: cardano
name: Cardano
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-applicable
  algorithm: null
  note: Ouroboros node-to-node mini-protocols share a raw TCP bearer with version negotiation and framing. That bearer has no cryptographic key agreement. Wallet API TLS and separate tunnels have their own settings.
  since_version: null
  sources:
    - url: https://ouroboros-network.cardano.intersectmbo.org/pdfs/network-spec/network-spec.pdf
      title: Ouroboros network specification
      published: null
      accessed: 2026-12-10
      quote: chain-sync, block-fetch and tx-submission mini-protocols will share a single TCP connection.
    - url: https://raw.githubusercontent.com/IntersectMBO/ouroboros-network/main/network-mux/src/Network/Mux/Bearer/Socket.hs
      title: Ouroboros multiplexer socket bearer
      published: null
      accessed: 2026-12-10
      quote: len <- Socket.recvBuf sd rbBuf rbSize
signatures:
  status: not-pq
  algorithm: Ed25519 and Ed25519-based KES
  note: Cardano wallet keys use Ed25519 derivation and block production uses a key-evolving signature with an Ed25519 leaf.
  since_version: null
  sources:
    - url: https://cips.cardano.org/cip/CIP-1852
      title: CIP-1852
      published: null
      accessed: 2026-12-10
      quote: Cardano is using BIP32-Ed25519
    - url: https://api.github.com/repos/cardano-foundation/CIPs/pulls/1341
      title: CIP-0213? | ML-DSA-44 KES Leaf for Post Quantum Consensus
      published: 2026-11-28
      accessed: 2026-12-10
      quote: the Ed25519 leaf is replaced with ML-DSA-44
summary: Cardano wallet keys use Ed25519 derivation and block production uses a key-evolving signature with an Ed25519 leaf. Ouroboros node-to-node mini-protocols share a raw TCP bearer with version negotiation and framing. That bearer has no cryptographic key agreement. Wallet API TLS and separate tunnels have their own settings. Draft CIP proposes replacing the KES leaf with ML-DSA-44.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/IntersectMBO/cardano-node
---

Cardano wallet keys use Ed25519 derivation and block production uses a key-evolving signature with an Ed25519 leaf. Ouroboros node-to-node mini-protocols share a raw TCP bearer with version negotiation and framing. That bearer has no cryptographic key agreement. Wallet API TLS and separate tunnels have their own settings. Draft CIP proposes replacing the KES leaf with ML-DSA-44.

[Source repository](https://github.com/IntersectMBO/cardano-node) · [License](https://raw.githubusercontent.com/IntersectMBO/cardano-node/11.1.3/LICENSE) (Apache-2.0) · [Release 11.1.3](https://github.com/IntersectMBO/cardano-node/releases/tag/11.1.3)

## Post-quantum work

- “It specifies a post quantum leaf for the key evolving signature” [CIP-0213? | ML-DSA-44 KES Leaf for Post Quantum Consensus](https://api.github.com/repos/cardano-foundation/CIPs/pulls/1341)
