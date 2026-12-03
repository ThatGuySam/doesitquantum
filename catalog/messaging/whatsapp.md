---
schema_version: 1
id: "whatsapp"
name: "WhatsApp"
kind: "app"
ecosystem: "messaging"
vendor: "Meta"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The October 30, 2026 v10 white paper describes the one-to-one E2EE session secret as a concatenation of classical ECDH outputs."
  sources:
    - url: "https://www.whatsapp.com/security/WhatsApp-Security-Whitepaper.pdf"
      title: "WhatsApp Encryption Overview"
      published: "2026-10-30"
      accessed: "2026-12-03"
      quote: "ECDH(Iinitiator, Srecipient) || ECDH(Einitiator, Irecipient) || ECDH(Einitiator, Srecipient) || ECDH(Einitiator, Orecipient)."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The identity key authenticating the signed prekey is Curve25519-based."
  sources:
    - url: "https://www.whatsapp.com/security/WhatsApp-Security-Whitepaper.pdf"
      title: "WhatsApp Encryption Overview"
      published: "2026-10-30"
      accessed: "2026-12-03"
      quote: "Identity Key Pair – A long-term Curve25519 key pair"
    - url: "https://www.whatsapp.com/security/WhatsApp-Security-Whitepaper.pdf"
      title: "WhatsApp Encryption Overview"
      published: "2026-10-30"
      accessed: "2026-12-03"
      quote: "signed by the Identity Key"
summary: "For message confidentiality use WhatsApp’s published session setup, independently of Meta edge TLS."
last_verified: "2026-12-03"
confidence: "unverified"
---

For message confidentiality use WhatsApp’s published session setup, independently of Meta edge TLS.
