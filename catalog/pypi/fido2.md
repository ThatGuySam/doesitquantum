---
schema_version: 1
id: "fido2"
name: "fido2"
kind: "package"
ecosystem: "pypi"
vendor: "Yubico"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "This status covers the CTAP PIN protocols using P-256 ECDH."
  sources:
    - url: "https://raw.githubusercontent.com/Yubico/python-fido2/main/fido2/ctap2/pin.py"
      title: "raw.githubusercontent.com · pin.py"
      published: null
      accessed: "2026-12-03"
      quote: "ec.SECP256R1()"
signatures:
  status: "pq-default"
  since_version: "2.2.1"
  algorithm: "ML-DSA-44, ML-DSA-65 and ML-DSA-87"
  note: "The supported COSE algorithm list includes these with a compatible cryptography provider. The authenticator still chooses a supported credential type."
  sources:
    - url: "https://raw.githubusercontent.com/Yubico/python-fido2/2.2.1/fido2/cose.py"
      title: "raw.githubusercontent.com · cose.py"
      published: null
      accessed: "2026-12-03"
      quote: "algs.extend([MLDSA44, MLDSA65, MLDSA87])"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
