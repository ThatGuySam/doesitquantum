---
schema_version: 3
description: X Layer is OKX’s Ethereum layer-2 blockchain built on the OP Stack.
description_source: https://github.com/okx/xlayer-reth
latest_known_version: v0.0.7.3-rc.1
latest_known_version_source: https://github.com/okx/xlayer-reth/releases/tag/v0.0.7.3-rc.1
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: x-layer
name: X Layer
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: unknown
  algorithm: null
  note: The X Layer execution node uses a Reth fork. Effective key agreement across its execution and consensus peer legs was unresolved.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/okx/xlayer-reth/v0.0.7.3-rc.1/Cargo.toml
      title: Cargo.toml
      published: null
      accessed: 2026-12-10
      quote: okx/reth rev aligned with deps/optimism
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: The standard OP Stack account path accepts Ethereum EVM transactions.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/okx/xlayer-toolkit/main/README.md
      title: README.md
      published: null
      accessed: 2026-12-10
      quote: X Layer is a Layer 2 blockchain network built on Optimism OP Stack.
    - url: https://raw.githubusercontent.com/ethereum/go-ethereum/v1.17.11/core/types/transaction_signing.go
      title: transaction_signing.go
      published: null
      accessed: 2026-12-10
      quote: using secp256k1
summary: The standard OP Stack account path accepts Ethereum EVM transactions. The X Layer execution node uses a Reth fork. Effective key agreement across its execution and consensus peer legs was unresolved. The upstream OP Stack has a post-quantum roadmap. X Layer’s adoption schedule was unresolved.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/okx/xlayer-reth
---

The standard OP Stack account path accepts Ethereum EVM transactions. The X Layer execution node uses a Reth fork. Effective key agreement across its execution and consensus peer legs was unresolved. The upstream OP Stack has a post-quantum roadmap. X Layer’s adoption schedule was unresolved.

[Source repository](https://github.com/okx/xlayer-reth) · [License](https://raw.githubusercontent.com/okx/xlayer-reth/v0.0.7.3-rc.1/LICENSE-APACHE) (Apache-2.0 OR MIT) · [Release v0.0.7.3-rc.1](https://github.com/okx/xlayer-reth/releases/tag/v0.0.7.3-rc.1)

## Post-quantum work

- “OP Stack chains will inherit a common roadmap” [a-post-quantum-roadmap-for-the-superchain](https://optimism.io/blog/a-post-quantum-roadmap-for-the-superchain)
