---
schema_version: 1
id: "github.com/ethereum/go-ethereum"
name: "github.com/ethereum/go-ethereum"
kind: "package"
ecosystem: "go"
vendor: "ethereum"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "This status covers its own classical ECIES and peer-encryption mechanisms."
  sources:
    - url: "https://raw.githubusercontent.com/ethereum/go-ethereum/master/crypto/ecies/ecies.go"
      title: "raw.githubusercontent.com · ecies.go"
      published: null
      accessed: "2026-12-03"
      quote: "ExportECDSA exports an ECIES public key as an ECDSA public key."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "Ethereum signing uses classical secp256k1 ECDSA."
  sources:
    - url: "https://raw.githubusercontent.com/ethereum/go-ethereum/master/crypto/signature_cgo.go"
      title: "raw.githubusercontent.com · signature_cgo.go"
      published: null
      accessed: "2026-12-03"
      quote: "Sign calculates an ECDSA signature."
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
---

Review the package’s key exchange and signature paths where it is used.
