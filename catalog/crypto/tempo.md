---
schema_version: 3
description: Tempo is an Ethereum-compatible layer-1 blockchain designed for payments.
description_source: https://github.com/tempoxyz/tempo
latest_known_version: tempo/v1.19.3
latest_known_version_source: https://github.com/tempoxyz/tempo/releases/tag/tempo/v1.19.3
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: tempo
name: Tempo
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: unknown
  algorithm: null
  note: Protocol and roadmap sources do not establish the negotiated production node key-agreement groups.
  since_version: null
  sources: []
signatures:
  status: not-pq
  algorithm: secp256k1, P-256, and WebAuthn
  note: The tagged protocol documentation describes classical account signature types.
  since_version: null
  sources:
    - url: https://docs.tempo.xyz/protocol/transactions/spec-tempo-transaction
      title: spec-tempo-transaction
      published: null
      accessed: 2026-12-10
      quote: Secp256k1 (0), P256 (1), or WebAuthn (2)
summary: The tagged protocol documentation describes classical account signature types. Protocol and roadmap sources do not establish the negotiated production node key-agreement groups. Tempo announces a Q1 2027 rollout target.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/tempoxyz/tempo
---

The tagged protocol documentation describes classical account signature types. Protocol and roadmap sources do not establish the negotiated production node key-agreement groups. Tempo announces a Q1 2027 rollout target.

[Source repository](https://github.com/tempoxyz/tempo) · [License](https://raw.githubusercontent.com/tempoxyz/tempo/tempo/v1.19.3/LICENSE-APACHE) (Apache-2.0 OR MIT) · [Release tempo/v1.19.3](https://github.com/tempoxyz/tempo/releases/tag/tempo/v1.19.3)

## Post-quantum work

- “Tempo is accelerating our post-quantum roadmap.” [tempo-is-going-post-quantum](https://tempo.com/blog/tempo-is-going-post-quantum/)
