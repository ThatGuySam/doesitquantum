---
schema_version: 3
description: Avalanche is a layer-1 blockchain platform with the C-Chain, P-Chain, and X-Chain.
description_source: https://github.com/ava-labs/avalanchego
latest_known_version: v1.15.4
latest_known_version_source: https://github.com/ava-labs/avalanchego/releases/tag/v1.15.4
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: avalanche
name: Avalanche
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: needs-info
  algorithm: TLS 1.3 peer transport
  note: AvalancheGo v1.15.4 uses TLS 1.3 for peer connections. Its source pins Go 1.26.10 and leaves the group list unset. Go can prefer a hybrid group with compatible peers. Build flags, runtime configuration, and live negotiation remain unresolved.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/ava-labs/avalanchego/v1.15.4/network/peer/tls_config.go
      title: AvalancheGo peer TLS configuration
      published: null
      accessed: 2026-12-10
      quote: "MinVersion:         tls.VersionTLS13,"
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA and BLS
  note: Standard transaction signing uses secp256k1. The PlatformVM signer also handles BLS proofs.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/ava-labs/avalanchego/v1.15.4/utils/crypto/secp256k1/secp256k1.go
      title: secp256k1.go
      published: null
      accessed: 2026-12-10
      quote: github.com/decred/dcrd/dcrec/secp256k1/v4/ecdsa
    - url: https://raw.githubusercontent.com/ava-labs/avalanchego/v1.15.4/vms/platformvm/signer/signer.go
      title: signer.go
      published: null
      accessed: 2026-12-10
      quote: Key returns the public BLS key if it exists.
summary: Standard transaction signing uses secp256k1. The PlatformVM signer also handles BLS proofs. AvalancheGo v1.15.4 uses TLS 1.3 for peer connections. Its source pins Go 1.26.10 and leaves the group list unset. Go can prefer a hybrid group with compatible peers. Build flags, runtime configuration, and live negotiation remain unresolved. Ava Labs published an EVM ML-DSA verification proof of concept.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/ava-labs/avalanchego
---

Standard transaction signing uses secp256k1. The PlatformVM signer also handles BLS proofs. AvalancheGo v1.15.4 uses TLS 1.3 for peer connections. Its source pins Go 1.26.10 and leaves the group list unset. Go can prefer a hybrid group with compatible peers. Build flags, runtime configuration, and live negotiation remain unresolved. Ava Labs published an EVM ML-DSA verification proof of concept.

[Source repository](https://github.com/ava-labs/avalanchego) · [License](https://raw.githubusercontent.com/ava-labs/avalanchego/v1.15.4/LICENSE) (BSD-3-Clause) · [Release v1.15.4](https://github.com/ava-labs/avalanchego/releases/tag/v1.15.4)

## Post-quantum work

- “Ava Labs has developed an EVM precompile for ML-DSA” [avalanche-publishes-working-proof-of-concept-post-quantum-signature-verification](https://www.avalanche.com/about/blog/avalanche-publishes-working-proof-of-concept-post-quantum-signature-verification)
