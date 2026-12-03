---
schema_version: 1
id: "xrp-ledger"
name: "XRP Ledger"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "XRP Ledger documents Ed25519 and secp256k1 ECDSA for transaction authorization."
last_verified: "2026-12-03"
confidence: "primary"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This field covers the ledger itself. Peer transport is outside the rating."
  sources: []
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "Ed25519 and ECDSA (secp256k1)"
  note: "The default varies by client. Ripple's roadmap targets a transition to post-quantum signatures by 2028. The signing schemes in the current mainnet documentation are elliptic-curve schemes."
  sources:
    - url: "https://xrpl.org/docs/concepts/accounts/cryptographic-keys#signing-algorithms"
      title: "XRP Ledger: Cryptographic Keys"
      published: null
      accessed: "2026-12-03"
      quote: "Many client libraries (such as xrpl.js) use Ed25519 as the default cryptographic algorithm"
    - url: "https://ripple.com/insights/post-quantum-readiness-on-the-xrp-ledger/"
      title: "Ripple: Post-Quantum Readiness on the XRP Ledger"
      published: null
      accessed: "2026-12-03"
      quote: "Full transition for PQ signatures (targeting 2028)"
---

# XRP Ledger

XRP Ledger documents Ed25519 and secp256k1 ECDSA for transaction authorization.
