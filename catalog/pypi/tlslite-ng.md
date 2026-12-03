---
schema_version: 1
id: "tlslite-ng"
name: "tlslite-ng"
kind: "package"
ecosystem: "pypi"
vendor: "tlsfuzzer"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The supported groups and TLS handshake settings list classical groups."
  sources:
    - url: "https://raw.githubusercontent.com/tlsfuzzer/tlslite-ng/master/tlslite/handshakesettings.py"
      title: "raw.githubusercontent.com · handshakesettings.py"
      published: null
      accessed: "2026-12-03"
      quote: "list of supported groups in TLS 1.3 as per RFC 8446"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The signature negotiation settings list classical algorithms."
  sources:
    - url: "https://raw.githubusercontent.com/tlsfuzzer/tlslite-ng/master/tlslite/handshakesettings.py"
      title: "raw.githubusercontent.com · handshakesettings.py"
      published: null
      accessed: "2026-12-03"
      quote: "RSA-PKCS#1 v1.5, RSA-PSS, DSA, or ECDSA"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
---

Review the package’s key exchange and signature paths where it is used.
