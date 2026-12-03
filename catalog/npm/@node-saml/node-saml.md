---
schema_version: 1
id: "@node-saml/node-saml"
name: "@node-saml/node-saml"
kind: "package"
ecosystem: "npm"
vendor: "node-saml"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The released XML Encryption path unwraps keys through xml-encryption and RSA schemes."
  sources:
    - url: "https://raw.githubusercontent.com/node-saml/node-saml/master/src/xml.ts"
      title: "raw.githubusercontent.com · xml.ts"
      published: null
      accessed: "2026-12-03"
      quote: "xmlenc#rsa-oaep-mgf1p"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "SAML message signing exposes its classical signature algorithm options."
  sources:
    - url: "https://raw.githubusercontent.com/node-saml/node-saml/master/src/types.ts"
      title: "raw.githubusercontent.com · types.ts"
      published: null
      accessed: "2026-12-03"
      quote: "export type SignatureAlgorithm = \"sha1\""
summary: "The reviewed SAML implementation uses classical XML encryption and signature algorithms."
last_verified: "2026-12-03"
confidence: "primary"
---

The reviewed SAML implementation uses classical XML encryption and signature algorithms.
