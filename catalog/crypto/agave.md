---
schema_version: 1
id: "agave"
name: "Agave (Solana validator)"
kind: "software"
ecosystem: "crypto"
vendor: "Anza"
parent: null
uses_public_key_crypto: "yes"
summary: "Agave verifies Ed25519 signatures on ordinary Solana transactions."
last_verified: "2026-12-03"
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
---

# Agave (Solana validator)

Agave verifies Ed25519 signatures on ordinary Solana transactions.

- [Solana network entry](./solana.md)
