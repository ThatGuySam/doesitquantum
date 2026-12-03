---
schema_version: 1
id: "cryptography"
name: "cryptography"
kind: "package"
ecosystem: "pypi"
vendor: "pyca"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "47.0.0"
  algorithm: "ML-KEM"
  note: "First shipped for AWS-LC and BoringSSL and available on upstream OpenSSL wheels from 48.0.0."
  sources:
    - url: "https://cryptography.io/en/latest/changelog/#v47-0-0"
      title: "cryptography.io · v47-0-0"
      published: null
      accessed: "2026-12-03"
      quote: "support for ML-KEM key encapsulation with AWS-LC and BoringSSL."
    - url: "https://cryptography.io/en/latest/changelog/#v48-0-0"
      title: "cryptography.io · v48-0-0"
      published: null
      accessed: "2026-12-03"
      quote: "post-quantum algorithms are now available to users of our wheels."
signatures:
  status: "pq-opt-in"
  since_version: "47.0.0"
  algorithm: "ML-DSA"
  note: "First shipped for AWS-LC and BoringSSL and available on upstream OpenSSL wheels from 48.0.0."
  sources:
    - url: "https://cryptography.io/en/latest/changelog/#v47-0-0"
      title: "cryptography.io · v47-0-0"
      published: null
      accessed: "2026-12-03"
      quote: "support for ML-DSA signing and verification with AWS-LC and BoringSSL."
    - url: "https://cryptography.io/en/latest/changelog/#v48-0-0"
      title: "cryptography.io · v48-0-0"
      published: null
      accessed: "2026-12-03"
      quote: "post-quantum algorithms are now available to users of our wheels."
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
