---
schema_version: 3
description: Zcash is a layer-1 blockchain with transparent and shielded transactions.
description_source: https://github.com/ZcashFoundation/zebra
latest_known_version: v7.3.0
latest_known_version_source: https://github.com/ZcashFoundation/zebra/releases/tag/v7.3.0
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: zcash
name: Zcash
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  algorithm: Jubjub and Pallas Diffie–Hellman key agreement
  note: This rating covers Sapling and Orchard-family note encryption, including the Ironwood pool. Peer transport is separate. Zebra v7.3.0 wraps the direct TCP peer stream with the Zcash message codec, with no separate transport key agreement on that leg.
  since_version: null
  sources:
    - url: https://zips.z.cash/protocol/nu7.pdf
      title: nu7.pdf
      published: null
      accessed: 2026-12-10
      quote: Diffie–Hellman with cofactor multiplication on Jubjub
    - url: https://zips.z.cash/protocol/nu7.pdf
      title: nu7.pdf
      published: null
      accessed: 2026-12-10
      quote: Diffie–Hellman on Pallas
    - url: https://raw.githubusercontent.com/ZcashFoundation/zebra/v7.3.0/zebra-network/src/peer/handshake.rs
      title: Zebra v7.3.0 peer handshake
      published: null
      accessed: 2026-12-10
      quote: let mut peer_conn = Framed::new(
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA, RedJubjub, and RedPallas
  note: Transparent operations use ECDSA. Shielded pools use RedDSA variants. Ironwood recoverability has a separate purpose.
  since_version: null
  sources:
    - url: https://zips.z.cash/protocol/nu7.pdf
      title: nu7.pdf
      published: null
      accessed: 2026-12-10
      quote: The signature scheme used in script operations is instantiated by ECDSA on the secp256k1 curve.
    - url: https://zips.z.cash/protocol/nu7.pdf
      title: nu7.pdf
      published: null
      accessed: 2026-12-10
      quote: RedDSA, RedJubjub, and RedPallas
summary: Transparent operations use ECDSA. Shielded pools use RedDSA variants. Ironwood recoverability has a separate purpose. This rating covers Sapling and Orchard-family note encryption, including the Ironwood pool. Peer transport is separate. Zebra v7.3.0 wraps the direct TCP peer stream with the Zcash message codec, with no separate transport key agreement on that leg. Ironwood quantum recoverability is shipped for notes. Bonsai is a draft for transparent signatures.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/ZcashFoundation/zebra
---

Transparent operations use ECDSA. Shielded pools use RedDSA variants. Ironwood recoverability has a separate purpose. This rating covers Sapling and Orchard-family note encryption, including the Ironwood pool. Peer transport is separate. Zebra v7.3.0 wraps the direct TCP peer stream with the Zcash message codec, with no separate transport key agreement on that leg. Ironwood quantum recoverability is shipped for notes. Bonsai is a draft for transparent signatures.

[Source repository](https://github.com/ZcashFoundation/zebra) · [License](https://raw.githubusercontent.com/ZcashFoundation/zebra/v7.3.0/LICENSE-APACHE) (Apache-2.0 OR MIT) · [Release v7.3.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.3.0)

## Post-quantum work

- “Quantum recoverability is the note-level change that defines Ironwood-pool” [quantum-recoverability.html](https://zcash.github.io/ironwood/concepts/quantum-recoverability.html)
- “Adds a draft ZIP for Bonsai, the hash-based signature scheme” [ZIP 274: Bonsai, a post-quantum transparent signature scheme](https://api.github.com/repos/zcash/zips/pulls/1520)
