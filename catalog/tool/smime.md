---
schema_version: 1
id: "smime"
name: "S/MIME"
kind: "protocol"
ecosystem: "tool"
vendor: "IETF"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-KEM"
  note: "Recipient and mail client must support the CMS KEMRecipientInfo profile."
  sources:
    - url: "https://www.rfc-editor.org/rfc/rfc9936.txt"
      title: "IETF RFC 9936"
      published: null
      accessed: "2026-12-03"
      quote: "using ML-KEM with the Cryptographic Message Syntax (CMS)"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "Signer and verifier must support the CMS signature profile."
  sources:
    - url: "https://www.rfc-editor.org/rfc/rfc9882.txt"
      title: "IETF RFC 9882"
      published: null
      accessed: "2026-12-03"
      quote: "using the ML-DSA signature algorithm with the Cryptographic Message Syntax (CMS)"
summary: "Check the algorithms in the recipient certificate and signed message."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the algorithms in the recipient certificate and signed message.
