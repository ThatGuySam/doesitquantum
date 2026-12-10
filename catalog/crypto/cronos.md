---
schema_version: 3
description: Cronos is an Ethereum-compatible blockchain built with the Cosmos SDK.
description_source: https://github.com/crypto-org-chain/cronos
latest_known_version: v1.8.2
latest_known_version_source: https://github.com/crypto-org-chain/cronos/releases/tag/v1.8.2
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: cronos
name: Cronos
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  algorithm: X25519 (CometBFT SecretConnection)
  note: The Cronos client pin selects this CometBFT fork. The cited peer handshake computes X25519.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/crypto-org-chain/cronos/v1.8.2/go.mod
      title: go.mod
      published: null
      accessed: 2026-12-10
      quote: github.com/crypto-org-chain/cometbft v0.0.0-20260729145603-14b7b93046e3
    - url: https://raw.githubusercontent.com/crypto-org-chain/cometbft/14b7b93046e3/p2p/conn/secret_connection.go
      title: secret_connection.go
      published: null
      accessed: 2026-12-10
      quote: Compute common diffie hellman secret using X25519.
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA for EVM transactions
  note: This assessment covers the regular EVM transaction account path. Validator consensus-key migration is separate.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/crypto-org-chain/cronos/v1.8.2/third_party/proto/ethermint/crypto/v1/ethsecp256k1/keys.proto
      title: keys.proto
      published: null
      accessed: 2026-12-10
      quote: package ethermint.crypto.v1.ethsecp256k1;
    - url: https://raw.githubusercontent.com/ethereum/go-ethereum/v1.17.11/core/types/transaction_signing.go
      title: transaction_signing.go
      published: null
      accessed: 2026-12-10
      quote: using secp256k1
summary: This assessment covers the regular EVM transaction account path. Validator consensus-key migration is separate. The Cronos client pin selects this CometBFT fork. The cited peer handshake computes X25519. Cronos pull request describes ML-DSA-65 validator key rotation in the planned upgrade.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/crypto-org-chain/cronos
---

This assessment covers the regular EVM transaction account path. Validator consensus-key migration is separate. The Cronos client pin selects this CometBFT fork. The cited peer handshake computes X25519. Cronos pull request describes ML-DSA-65 validator key rotation in the planned upgrade.

[Source repository](https://github.com/crypto-org-chain/cronos) · [License](https://raw.githubusercontent.com/crypto-org-chain/cronos/v1.8.2/LICENSE) (Apache-2.0) · [Release v1.8.2](https://github.com/crypto-org-chain/cronos/releases/tag/v1.8.2)

## Post-quantum work

- “Validators can rotate consensus keys, including to ML-DSA-65 keys.” [feat!: upgrade to cosmos-sdk v0.55 and add the v1.9 upgrade handler](https://api.github.com/repos/crypto-org-chain/cronos/pulls/2263)
