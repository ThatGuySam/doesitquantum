---
schema_version: 3
description: Flare is an Ethereum-compatible layer-1 blockchain with built-in data protocols.
description_source: https://github.com/flare-foundation/go-flare
latest_known_version: v1.15.3
latest_known_version_source: https://github.com/flare-foundation/go-flare/releases/tag/v1.15.3
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: flare
name: Flare
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: unknown
  algorithm: null
  note: The AvalancheGo-derived peer client requires TLS 1.3. Actual key-share groups were unresolved.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/flare-foundation/go-flare/v1.15.3/avalanchego/network/peer/tls_config.go
      title: tls_config.go
      published: null
      accessed: 2026-12-10
      quote: "MinVersion:         tls.VersionTLS13,"
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: Standard EVM account signing. The review does not cover all Flare data and validator protocols.
  since_version: null
  sources:
    - url: https://dev.flare.network/network/overview
      title: overview
      published: null
      accessed: 2026-12-10
      quote: EVM-compatible, permissionless networks
    - url: https://raw.githubusercontent.com/ethereum/go-ethereum/v1.17.11/core/types/transaction_signing.go
      title: transaction_signing.go
      published: null
      accessed: 2026-12-10
      quote: using secp256k1
summary: Standard EVM account signing. The review does not cover all Flare data and validator protocols. The AvalancheGo-derived peer client requires TLS 1.3. Actual key-share groups were unresolved. Flare Research published a hybrid EVM signature design. A production rollout was unresolved.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/flare-foundation/go-flare
---

Standard EVM account signing. The review does not cover all Flare data and validator protocols. The AvalancheGo-derived peer client requires TLS 1.3. Actual key-share groups were unresolved. Flare Research published a hybrid EVM signature design. A production rollout was unresolved.

[Source repository](https://github.com/flare-foundation/go-flare) · [License](https://raw.githubusercontent.com/flare-foundation/go-flare/v1.15.3/avalanchego/LICENSE) (BSD-3-Clause for the AvalancheGo-derived client) · [Release v1.15.3](https://github.com/flare-foundation/go-flare/releases/tag/v1.15.3)

## Post-quantum work

- “A hybrid post-quantum digital signature scheme for the Ethereum virtual machine” [20220722-HybridPostQuantumDigitalSignatureSchemeForTheEthereumVirtualMachine.pdf](https://dev.flare.network/pdf/whitepapers/20220722-HybridPostQuantumDigitalSignatureSchemeForTheEthereumVirtualMachine.pdf)
