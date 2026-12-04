---
schema_version: 1
id: "eth"
name: "eth"
kind: "package"
ecosystem: "rubygems"
vendor: "q9f"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://rubygems.org/api/v1/gems/eth.json"
      title: "RubyGems publisher metadata for eth"
      published: null
      accessed: "2026-12-03"
      quote: "Library to handle Ethereum accounts, messages, and transactions."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "ECDSA over secp256k1"
  note: "The eth.rb 0.5.18 Ethereum key and signing path use secp256k1."
  sources:
    - url: "https://raw.githubusercontent.com/q9f/eth.rb/v0.5.18/lib/eth/key.rb"
      title: "eth.rb 0.5.18 Ethereum key type"
      published: null
      accessed: "2026-12-03"
      quote: "The {Eth::Key} class to handle Secp256k1 private/public key-pairs."
    - url: "https://raw.githubusercontent.com/q9f/eth.rb/v0.5.18/lib/eth/key.rb"
      title: "eth.rb 0.5.18 recoverable signature call"
      published: null
      accessed: "2026-12-03"
      quote: "context.sign_recoverable(@private_key, blob).compact"
summary: "Check Ethereum secp256k1 signatures where this dependency is used."
last_verified: "2026-12-03"
confidence: "primary"
---

Check Ethereum secp256k1 signatures where this dependency is used.
