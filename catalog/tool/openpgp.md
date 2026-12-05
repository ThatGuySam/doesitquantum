---
schema_version: 3
description: OpenPGP defines a format for encrypting and signing messages and files.
description_source: https://www.rfc-editor.org/rfc/rfc9980.txt
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "openpgp"
name: "OpenPGP"
kind: "protocol"
ecosystem: "tool"
vendor: "IETF"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-KEM + ECDH"
  note: "RFC 9980 defines composite encryption keys."
  sources:
    - url: "https://www.rfc-editor.org/rfc/rfc9980.txt"
      title: "IETF RFC 9980"
      published: null
      accessed: "2026-12-03"
      quote: "composite public key encryption based on ML-KEM"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA + ECC, SLH-DSA"
  note: "RFC 9980 defines additional signing key types."
  sources:
    - url: "https://www.rfc-editor.org/rfc/rfc9980.txt"
      title: "IETF RFC 9980"
      published: null
      accessed: "2026-12-03"
      quote: "composite public key signatures based on ML-DSA"
summary: "Choose a supported PQ recipient key and signing key separately."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: file-encryption
scope_sources:
  - url: https://www.rfc-editor.org/rfc/rfc9980.txt
    title: IETF RFC 9980
    published: null
    accessed: '2026-12-03'
    quote: composite public key encryption based on ML-KEM
    id: key-exchange-1
  - url: https://www.rfc-editor.org/rfc/rfc9980.txt
    title: IETF RFC 9980
    published: null
    accessed: '2026-12-03'
    quote: composite public key signatures based on ML-DSA
    id: signatures-1
scopes:
  - id: file-encryption
    label: OpenPGP file encryption and signing
    operation: file-encryption
    plane: at-rest
    applies_when: An implementation of the composite ML-KEM encryption or ML-DSA signing format, with compatible keys selected.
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
        note: RFC 9980 defines composite encryption keys.
        basis: primary
        since_version: null
        algorithm: ML-KEM + ECDH
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: pq-opt-in
        note: RFC 9980 defines additional signing key types.
        basis: primary
        since_version: null
        algorithm: ML-DSA + ECC, SLH-DSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Choose a supported PQ recipient key and signing key separately.
