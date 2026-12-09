---
schema_version: 3
description: Agave is a Solana validator and RPC client.
description_source: https://github.com/anza-xyz/agave
latest_known_version: v4.5.0
latest_known_version_source: https://api.github.com/repos/anza-xyz/agave/releases/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "agave"
name: "Agave (Solana validator)"
kind: "software"
ecosystem: "crypto"
vendor: "Anza"
parent: null
uses_public_key_crypto: "yes"
summary: "Agave verifies Ed25519 signatures on ordinary Solana transactions."
last_verified: "2026-12-09"
confidence: "primary"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The key exchange used by the production validator transports is unverified."
  sources: []
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "Ed25519"
  note: "This covers the validator's native transaction verification. A separately authored Solana program can check additional signatures as part of its own instructions."
  sources:
    - url: "https://raw.githubusercontent.com/anza-xyz/agave/master/perf/src/sigverify.rs"
      title: "Agave: Ed25519 signature verification"
      published: null
      accessed: "2026-12-03"
      quote: "pub fn ed25519_verify("
    - url: "https://solana.com/developers/docs/core/transactions/transaction-structure#signatures"
      title: "Solana transaction structure"
      published: null
      accessed: "2026-12-03"
      quote: "is a 64-byte Ed25519 signature of the serialized"
    - url: "https://github.com/anza-xyz/agave/releases/tag/v4.5.0"
      title: "Anza Agave v4.5.0 release"
      published: null
      accessed: "2026-12-09"
      quote: "Release v4.5.0"
headline_scope: transaction-signing
scope_sources:
  - url: https://raw.githubusercontent.com/anza-xyz/agave/master/perf/src/sigverify.rs
    title: 'Agave: Ed25519 signature verification'
    published: null
    accessed: '2026-12-03'
    quote: pub fn ed25519_verify(
    id: signatures-1
  - url: https://solana.com/developers/docs/core/transactions/transaction-structure#signatures
    title: Solana transaction structure
    published: null
    accessed: '2026-12-03'
    quote: is a 64-byte Ed25519 signature of the serialized
    id: signatures-2
scopes:
  - id: transaction-signing
    label: Agave ordinary Solana signature verification
    operation: transaction-signing
    plane: data
    applies_when: The documented transaction authorization or verification operation named in this scope. Node transport and other signature paths are separate.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - signatures-1
      - signatures-2
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: This covers the validator's native transaction verification. A separately authored Solana program can check additional signatures as part
          of its own instructions.
        basis: primary
        since_version: null
        algorithm: Ed25519
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Agave (Solana validator)

Agave verifies Ed25519 signatures on ordinary Solana transactions.

- [Solana network entry](./solana.md)
