---
schema_version: 3
description: SSV Network distributes Ethereum validator duties across multiple operators.
description_source: https://github.com/ssvlabs/ssv
latest_known_version: v2.5.2
latest_known_version_source: https://github.com/ssvlabs/ssv/releases/tag/v2.5.2
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: ssv-network
name: SSV Network
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: unknown
  algorithm: null
  note: Operator peer networking uses libp2p. The negotiated transport and key-agreement defaults were unresolved.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/ssvlabs/ssv/v2.5.2/go.mod
      title: go.mod
      published: null
      accessed: 2026-12-10
      quote: github.com/libp2p/go-libp2p v0.49.0
signatures:
  status: not-pq
  algorithm: Threshold BLS12-381
  note: The validator path uses key shares and reconstructs standard Ethereum BLS signatures.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/ssvlabs/ssv/v2.5.2/protocol/v2/types/bls.go
      title: bls.go
      published: null
      accessed: 2026-12-10
      quote: DeserializeBLSPublicKey deserializes a bls.PublicKey from bytes
    - url: https://raw.githubusercontent.com/ethereum/consensus-specs/master/specs/phase0/beacon-chain.md
      title: beacon-chain.md
      published: null
      accessed: 2026-12-10
      quote: BLS12-381
summary: The validator path uses key shares and reconstructs standard Ethereum BLS signatures. Operator peer networking uses libp2p. The negotiated transport and key-agreement defaults were unresolved.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/ssvlabs/ssv
---

The validator path uses key shares and reconstructs standard Ethereum BLS signatures. Operator peer networking uses libp2p. The negotiated transport and key-agreement defaults were unresolved.

[Source repository](https://github.com/ssvlabs/ssv) · [License](https://raw.githubusercontent.com/ssvlabs/ssv/v2.5.2/LICENSE) (GPL-3.0) · [Release v2.5.2](https://github.com/ssvlabs/ssv/releases/tag/v2.5.2)
