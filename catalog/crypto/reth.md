---
schema_version: 3
description: Reth is a Rust Ethereum execution client.
description_source: https://github.com/paradigmxyz/reth
latest_known_version: v2.12.1
latest_known_version_source: https://github.com/paradigmxyz/reth/releases/tag/v2.12.1
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: reth
name: Reth
kind: software
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  algorithm: secp256k1 ECDH / ECIES
  note: Peer transport uses an ECDH-derived secret in its RLPx implementation.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/paradigmxyz/reth/v2.12.1/crates/net/ecies/src/algorithm.rs
      title: algorithm.rs
      published: null
      accessed: 2026-12-10
      quote: Computes the shared secret with ECDH
    - url: https://raw.githubusercontent.com/paradigmxyz/reth/v2.12.1/crates/net/ecies/src/algorithm.rs
      title: algorithm.rs
      published: null
      accessed: 2026-12-10
      quote: secp256k1::ecdh::shared_secret_point
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: Standard EVM transaction verification and software signing in execution-client scope.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/paradigmxyz/reth/v2.12.1/crates/rpc/rpc-eth-api/src/helpers/signer.rs
      title: signer.rs
      published: null
      accessed: 2026-12-10
      quote: async fn sign_transaction(
    - url: https://raw.githubusercontent.com/ethereum/go-ethereum/v1.17.11/core/types/transaction_signing.go
      title: transaction_signing.go
      published: null
      accessed: 2026-12-10
      quote: using secp256k1
summary: Standard EVM transaction verification and software signing in execution-client scope. Peer transport uses an ECDH-derived secret in its RLPx implementation. The Ethereum Foundation roadmap describes protocol-level migration. Client-specific shipping was unresolved.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/paradigmxyz/reth
---

Standard EVM transaction verification and software signing in execution-client scope. Peer transport uses an ECDH-derived secret in its RLPx implementation. The Ethereum Foundation roadmap describes protocol-level migration. Client-specific shipping was unresolved.

[Source repository](https://github.com/paradigmxyz/reth) · [License](https://raw.githubusercontent.com/paradigmxyz/reth/v2.12.1/LICENSE-APACHE) (Apache-2.0 OR MIT) · [Release v2.12.1](https://github.com/paradigmxyz/reth/releases/tag/v2.12.1)

## Post-quantum work

- “Replacing the validator signature scheme (BLS) with post-quantum alternatives” [pq.ethereum.org](https://pq.ethereum.org/)
