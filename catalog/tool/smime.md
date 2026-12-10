---
schema_version: 3
description: S/MIME defines how email can be signed and encrypted using certificates.
description_source: https://www.rfc-editor.org/rfc/rfc9936.txt
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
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
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: file-encryption
scope_sources:
  - url: https://www.rfc-editor.org/rfc/rfc9936.txt
    title: IETF RFC 9936
    published: null
    accessed: '2026-12-03'
    quote: using ML-KEM with the Cryptographic Message Syntax (CMS)
    id: key-exchange-1
  - url: https://www.rfc-editor.org/rfc/rfc9882.txt
    title: IETF RFC 9882
    published: null
    accessed: '2026-12-03'
    quote: using the ML-DSA signature algorithm with the Cryptographic Message Syntax (CMS)
    id: signatures-1
scopes:
  - id: file-encryption
    label: S/MIME message encryption and signing
    operation: file-encryption
    plane: at-rest
    applies_when: CMS messages using the selected ML-KEM recipient keys or ML-DSA signing keys in compatible clients. SMTP transport is separate.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: Recipient and mail client must support the CMS KEMRecipientInfo profile.
        basis: primary
        since_version: null
        algorithm: ML-KEM
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Signer and verifier must support the CMS signature profile.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check the algorithms in the recipient certificate and signed message.
