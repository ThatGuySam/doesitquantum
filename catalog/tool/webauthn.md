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
  requires: [api-call]
  since_version: null
  algorithm: "ML-DSA"
  note: "A relying party can request a COSE ML-DSA algorithm in pubKeyCredParams at registration. The client and authenticator must also support it. The WebAuthn-specific profile remains a draft."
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
    - url: "https://raw.githubusercontent.com/w3c/webauthn/2769f8cc0573b64b46c466ed3c84b087f59f74d3/index.bs"
      title: "W3C WebAuthn credential algorithm selection"
      published: null
      accessed: "2026-12-28"
      quote: "<dfn>pubKeyCredParams</dfn>\n    ::  This member lists the key types and signature algorithms the [=[RP]=] supports,\n        ordered from most preferred to least preferred."
    - url: "https://raw.githubusercontent.com/go-webauthn/webauthn/v0.18.2/webauthn/registration_credential_parameters_mldsa.go"
      title: "Go WebAuthn 0.18.2 ML-DSA policy example"
      published: null
      accessed: "2026-12-28"
      quote: "A Relying Party which does want to enforce one names the ML-DSA identifiers\n// on their own."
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
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/w3c/webauthn/2769f8cc0573b64b46c466ed3c84b087f59f74d3/index.bs"
    title: "W3C WebAuthn credential algorithm selection"
    published: null
    accessed: "2026-12-28"
    quote: "<dfn>pubKeyCredParams</dfn>\n    ::  This member lists the key types and signature algorithms the [=[RP]=] supports,\n        ordered from most preferred to least preferred."
  - id: "signatures-setup-2"
    url: "https://raw.githubusercontent.com/go-webauthn/webauthn/v0.18.2/webauthn/registration_credential_parameters_mldsa.go"
    title: "Go WebAuthn 0.18.2 ML-DSA policy example"
    published: null
    accessed: "2026-12-28"
    quote: "A Relying Party which does want to enforce one names the ML-DSA identifiers\n// on their own."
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
        note: "A relying party can request a COSE ML-DSA algorithm in pubKeyCredParams at registration. The client and authenticator must also support it. The WebAuthn-specific profile remains a draft."
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-3
          - signatures-setup
          - signatures-setup-2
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
        note: "A relying party can request a COSE ML-DSA algorithm in pubKeyCredParams at registration. The client and authenticator must also support it. The WebAuthn-specific profile remains a draft."
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-3
          - signatures-setup
          - signatures-setup-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Inspect the algorithm on the registered credential.
