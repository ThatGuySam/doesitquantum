---
schema_version: 3
description: Monad is an Ethereum-compatible layer-1 blockchain.
description_source: https://github.com/category-labs/monad
latest_known_version: v0.17.0
latest_known_version_source: https://github.com/category-labs/monad/releases/tag/v0.17.0
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: monad
name: Monad
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: unknown
  algorithm: null
  note: The production validator transport key establishment was unresolved.
  since_version: null
  sources: []
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA; validator BLS
  note: Standard EVM account signing and MonadBFT votes use classical schemes.
  since_version: null
  sources:
    - url: https://docs.monad.xyz/monad-arch/consensus/monad-bft
      title: monad-bft
      published: null
      accessed: 2026-12-10
      quote: validators sign with BLS signatures
    - url: https://raw.githubusercontent.com/ethereum/go-ethereum/v1.17.11/core/types/transaction_signing.go
      title: transaction_signing.go
      published: null
      accessed: 2026-12-10
      quote: using secp256k1
summary: Standard EVM account signing and MonadBFT votes use classical schemes. The production validator transport key establishment was unresolved. The roadmap prioritizes wallet authentication and consensus.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/category-labs/monad
---

Standard EVM account signing and MonadBFT votes use classical schemes. The production validator transport key establishment was unresolved. The roadmap prioritizes wallet authentication and consensus.

[Source repository](https://github.com/category-labs/monad) · [License](https://raw.githubusercontent.com/category-labs/monad/v0.17.0/LICENSE) (GPL-3.0) · [Release v0.17.0](https://github.com/category-labs/monad/releases/tag/v0.17.0)

## Post-quantum work

- “starting with wallet authentication and consensus” [post-quantum-roadmap](https://monad.xyz/blog/post-quantum-roadmap)
