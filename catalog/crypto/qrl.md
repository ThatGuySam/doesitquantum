---
schema_version: 1
id: "qrl"
name: "Quantum Resistant Ledger (QRL)"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "QRL mainnet uses XMSS hash-based signatures for transactions."
last_verified: "2026-12-03"
confidence: "primary"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This field covers the ledger itself. Peer transport is outside the rating."
  sources: []
signatures:
  status: "pq-default"
  since_version: null
  algorithm: "XMSS"
  note: "Transactions use stateful XMSS signatures. The QRL 2.0 roadmap describes a separate network upgrade."
  sources:
    - url: "https://docs.theqrl.org/build/fundamentals/ots-keys/"
      title: "QRL documentation: One Time Signature Keys"
      published: null
      accessed: "2026-12-03"
      quote: "OTS key indexes are used to sign transactions on-chain"
    - url: "https://www.theqrl.org/"
      title: "QRL Foundation: network overview"
      published: null
      accessed: "2026-12-03"
      quote: "A powerful blockchain platform secured by XMSS"
---

# Quantum Resistant Ledger (QRL)

QRL mainnet uses XMSS hash-based signatures for transactions.
