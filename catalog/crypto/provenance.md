---
schema_version: 3
description: Provenance Blockchain is a Cosmos SDK-based network for financial applications.
description_source: https://github.com/provenance-io/provenance
latest_known_version: v1.31.0
latest_known_version_source: https://github.com/provenance-io/provenance/releases/tag/v1.31.0
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: provenance
name: Provenance Blockchain
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  algorithm: X25519 (CometBFT SecretConnection)
  note: The reviewed tag pins CometBFT v0.38.23. Its SecretConnection uses X25519.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/provenance-io/provenance/v1.31.0/go.mod
      title: go.mod
      published: null
      accessed: 2026-12-10
      quote: github.com/cometbft/cometbft v0.38.23
    - url: https://raw.githubusercontent.com/cometbft/cometbft/v0.38.23/p2p/conn/secret_connection.go
      title: secret_connection.go
      published: null
      accessed: 2026-12-10
      quote: Compute common diffie hellman secret using X25519.
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: The reviewed Cosmos account public key is secp256k1, with Cosmos SDK transaction signing.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/provenance-io/provenance/v1.31.0/third_party/proto/cosmos/crypto/secp256k1/keys.proto
      title: keys.proto
      published: null
      accessed: 2026-12-10
      quote: PubKey defines a secp256k1 public key
    - url: https://raw.githubusercontent.com/cosmos/cosmos-sdk/v0.53.0/crypto/keys/secp256k1/secp256k1.go
      title: secp256k1.go
      published: null
      accessed: 2026-12-10
      quote: secp256k1.PrivKeyFromBytes
summary: The reviewed Cosmos account public key is secp256k1, with Cosmos SDK transaction signing. The reviewed tag pins CometBFT v0.38.23. Its SecretConnection uses X25519.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/provenance-io/provenance
---

The reviewed Cosmos account public key is secp256k1, with Cosmos SDK transaction signing. The reviewed tag pins CometBFT v0.38.23. Its SecretConnection uses X25519.

[Source repository](https://github.com/provenance-io/provenance) · [License](https://raw.githubusercontent.com/provenance-io/provenance/v1.31.0/LICENSE) (Apache-2.0) · [Release v1.31.0](https://github.com/provenance-io/provenance/releases/tag/v1.31.0)
