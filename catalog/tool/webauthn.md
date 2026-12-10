---
schema_version: 3
description: WebAuthn lets websites authenticate users with public-key credentials.
description_source: https://www.w3.org/TR/webauthn-3/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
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
    - url: "https://www.iana.org/assignments/cose"
      title: "CBOR Object Signing and Encryption (COSE)"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA-44 -48 CBOR Object Signing Algorithm for ML-DSA-44"
summary: "Inspect the algorithm on the registered credential."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: webauthn
scope_sources:
  - url: https://www.w3.org/TR/webauthn-3/
    title: 'Web Authentication: An API for accessing Public Key Credentials - Level 3'
    published: null
    accessed: '2026-12-03'
    quote: Public Key Credentials
    id: key-exchange-1
  - url: https://www.w3.org/TR/webauthn-3/
    title: 'Web Authentication: An API for accessing Public Key Credentials - Level 3'
    published: null
    accessed: '2026-12-03'
    quote: can generate an assertion signature for a discoverable credential
    id: key-exchange-2
  - url: https://www.w3.org/TR/webauthn-3/
    title: 'Web Authentication: An API for accessing Public Key Credentials - Level 3'
    published: null
    accessed: '2026-12-03'
    quote: a COSEAlgorithmIdentifier
    id: signatures-1
  - url: https://www.rfc-editor.org/rfc/rfc9964.txt
    title: IETF RFC 9964
    published: null
    accessed: '2026-12-03'
    quote: use ML-DSA keys and signatures as described in [FIPS-204] in conjunction with JOSE and COSE
    id: signatures-2
  - url: https://www.iana.org/assignments/cose
    title: CBOR Object Signing and Encryption (COSE)
    published: null
    accessed: '2026-12-03'
    quote: ML-DSA-44 -48 CBOR Object Signing Algorithm for ML-DSA-44
    id: signatures-3
scopes:
  - id: webauthn
    label: WebAuthn relying-party assertion
    operation: webauthn
    plane: data
    applies_when: A client authenticator and relying party with explicitly selected compatible ML-DSA credentials and algorithm policy.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - signatures-2
      - signatures-3
    claims:
      - role: client
        capability: key_exchange
        status: not-applicable
        note: The authentication ceremony proves possession of a signing credential.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: client
        capability: signatures
        status: pq-opt-in
        note: Optional COSE ML-DSA algorithms require support in the relying party, client and authenticator; the WebAuthn-specific profile is a draft.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-3
      - role: server
        capability: key_exchange
        status: not-applicable
        note: The authentication ceremony proves possession of a signing credential.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: server
        capability: signatures
        status: pq-opt-in
        note: Optional COSE ML-DSA algorithms require support in the relying party, client and authenticator; the WebAuthn-specific profile is a draft.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Inspect the algorithm on the registered credential.
