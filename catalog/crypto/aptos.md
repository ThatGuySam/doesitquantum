---
schema_version: 1
id: "aptos"
name: "Aptos"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Aptos defaults to Ed25519 transaction signatures."
last_verified: "2026-12-03"
confidence: "primary"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This field covers the ledger itself. Peer transport is outside the rating."
  sources: []
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "Ed25519 (default), ECDSA (supported account modes)"
  note: "Accepted AIP-137 specifies SLH-DSA-SHA2-128s. On December 3, 2026, Aptos's public configuration showed feature 107 disabled on mainnet and testnet and enabled on devnet."
  sources:
    - url: "https://aptos.dev/network/blockchain/accounts"
      title: "Aptos documentation: Accounts"
      published: null
      accessed: "2026-12-03"
      quote: "The Aptos blockchain defaults to Ed25519 signature transactions."
    - url: "https://github.com/aptos-foundation/AIPs/blob/main/aips/aip-137-post-quantum-aptos-accounts-via-slh-dsa-sha2-128s.md"
      title: "AIP-137: Post-quantum Aptos accounts"
      published: null
      accessed: "2026-12-03"
      quote: "Post-quantum Aptos accounts via SLH-DSA-SHA2-128s signatures"
    - url: "https://raw.githubusercontent.com/aptos-labs/aptos-core/main/types/src/on_chain_config/aptos_features.rs"
      title: "Aptos Core: on-chain feature registry"
      published: null
      accessed: "2026-12-03"
      quote: "SLH_DSA_SHA2_128S_SIGNATURE = 107,"
---

# Aptos

Aptos defaults to Ed25519 transaction signatures.
