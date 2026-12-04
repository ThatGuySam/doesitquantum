---
schema_version: 1
id: "github.com/ProtonMail/go-crypto"
name: "github.com/ProtonMail/go-crypto"
kind: "package"
ecosystem: "go"
vendor: "ProtonMail"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "v1.5.0"
  algorithm: "OpenPGP ML-KEM hybrids"
  note: "First regular release with RFC 9980 support. The v1.1.3-proton tag shipped an earlier wire-format draft."
  sources:
    - url: "https://github.com/ProtonMail/go-crypto/releases/tag/v1.5.0"
      title: "ProtonMail/go-crypto v1.5.0 release notes"
      published: "2026-09-23"
      accessed: "2026-12-03"
      quote: "Implement ML-KEM, ML-DSA, and SLH-DSA"
    - url: "https://raw.githubusercontent.com/ProtonMail/go-crypto/v1.1.3-proton/openpgp/packet/public_key.go"
      title: "raw.githubusercontent.com · public_key.go"
      published: null
      accessed: "2026-12-03"
      quote: "parseMlkemEcdh parses a ML-KEM + ECC public key"
signatures:
  status: "pq-opt-in"
  since_version: "v1.5.0"
  algorithm: "OpenPGP ML-DSA hybrids and SLH-DSA"
  note: "First regular release with RFC 9980 support. The v1.1.3-proton tag shipped an earlier wire-format draft."
  sources:
    - url: "https://github.com/ProtonMail/go-crypto/releases/tag/v1.5.0"
      title: "ProtonMail/go-crypto v1.5.0 release notes"
      published: "2026-09-23"
      accessed: "2026-12-03"
      quote: "Implement ML-KEM, ML-DSA, and SLH-DSA"
    - url: "https://raw.githubusercontent.com/ProtonMail/go-crypto/v1.1.3-proton/openpgp/packet/public_key.go"
      title: "raw.githubusercontent.com · public_key.go"
      published: null
      accessed: "2026-12-03"
      quote: "parseMldsaEddsa parses a ML-DSA + EdDSA public key"
summary: "Version 1.5.0 adds opt-in OpenPGP ML-KEM, ML-DSA and SLH-DSA."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "github.com/protonmail"
statements:
  - url: "https://github.com/ProtonMail/go-crypto/releases/tag/v1.5.0"
    title: "Proton Mail Go Crypto 1.5.0 release notes"
    published: "2026-09-23"
    accessed: "2026-12-03"
    quote: "Implement ML-KEM, ML-DSA, and SLH-DSA in #316"
    publisher: "Proton Mail"
    kind: "release-notes"
---

Version 1.5.0 adds opt-in OpenPGP ML-KEM, ML-DSA and SLH-DSA.

## Official statements

- [Proton Mail Go Crypto 1.5.0 release notes](<https://github.com/ProtonMail/go-crypto/releases/tag/v1.5.0>) · 2026-09-23
