---
schema_version: 1
id: "webauthn"
name: "WebAuthn / passkeys"
kind: "protocol"
ecosystem: "tool"
vendor: "W3C"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "The authentication ceremony proves possession of a signing credential."
  sources:
    - url: "https://www.w3.org/TR/webauthn-3/"
      title: "Web Authentication: An API for accessing Public Key Credentials - Level 3"
      published: null
      accessed: "2026-12-03"
      quote: "Public Key Credentials"
    - url: "https://www.w3.org/TR/webauthn-3/"
      title: "Web Authentication: An API for accessing Public Key Credentials - Level 3"
      published: null
      accessed: "2026-12-03"
      quote: "can generate an assertion signature for a discoverable credential"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "Optional COSE ML-DSA algorithms require support in the relying party, client and authenticator; the WebAuthn-specific profile is a draft."
  sources:
    - url: "https://www.w3.org/TR/webauthn-3/"
      title: "Web Authentication: An API for accessing Public Key Credentials - Level 3"
      published: null
      accessed: "2026-12-03"
      quote: "a COSEAlgorithmIdentifier"
    - url: "https://www.rfc-editor.org/rfc/rfc9964.txt"
      title: "IETF RFC 9964"
      published: null
      accessed: "2026-12-03"
      quote: "use ML-DSA keys and signatures as described in [FIPS-204] in conjunction with JOSE and COSE"
    - url: "https://www.iana.org/assignments/cose/cose.xhtml"
      title: "CBOR Object Signing and Encryption (COSE)"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA-44 -48 CBOR Object Signing Algorithm for ML-DSA-44"
summary: "Inspect the algorithm on the registered credential."
last_verified: "2026-12-03"
confidence: "primary"
---

Inspect the algorithm on the registered credential.
