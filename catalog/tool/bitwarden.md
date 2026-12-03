---
schema_version: 1
id: "bitwarden"
name: "Bitwarden"
kind: "app"
ecosystem: "tool"
vendor: "Bitwarden"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "Public-key encryption for sharing uses RSA-OAEP on account encryption versions 1 and 2."
  sources:
    - url: "https://bitwarden.com/help/bitwarden-security-white-paper/"
      title: "Bitwarden Security Whitepaper | Bitwarden"
      published: null
      accessed: "2026-12-03"
      quote: "Public-key encryption is performed using RSA in Optimal Asymmetric Encryption Padding (OAEP) mode"
signatures:
  status: "pq-default"
  since_version: "account encryption v2"
  algorithm: "ML-DSA-44"
  note: "New accounts from November 2026 use a signing key under account encryption version 2."
  sources:
    - url: "https://bitwarden.com/help/bitwarden-security-white-paper/"
      title: "Bitwarden Security Whitepaper | Bitwarden"
      published: null
      accessed: "2026-12-03"
      quote: "an RSA key pair for public-key encryption, and an ML-DSA-44 key pair for digital signatures."
summary: "Check the account encryption version when evaluating vault signing and sharing."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the account encryption version when evaluating vault signing and sharing.
