---
schema_version: 1
id: "ring"
name: "ring"
kind: "package"
ecosystem: "crates"
vendor: "briansmith"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The agreement API documents classical curve algorithms."
  sources:
    - url: "https://docs.rs/ring/latest/ring/agreement/index.html"
      title: "docs.rs · index.html"
      published: null
      accessed: "2026-12-03"
      quote: "X25519"
    - url: "https://github.com/briansmith/ring/issues/1685"
      title: "Closed upstream tracker"
      published: "2023-10-02"
      accessed: "2026-12-03"
      quote: "Add Kyber"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The signature module lists RSA, ECDSA and Ed25519."
  sources:
    - url: "https://docs.rs/ring/latest/ring/signature/index.html"
      title: "docs.rs · index.html"
      published: null
      accessed: "2026-12-03"
      quote: "ECDSA_*_ASN1"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
---

Review the package’s key exchange and signature paths where it is used.
