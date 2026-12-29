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
  requires: [api-call]
  since_version: null
  algorithm: "ML-KEM + ECDH"
  note: "RFC 9980 defines composite encryption keys. For example, Bouncy Castle 1.87 provides an API to generate an ML-KEM-768 and X25519 recipient key."
  sources:
    - url: "https://www.rfc-editor.org/rfc/rfc9980.txt"
      title: "IETF RFC 9980"
      published: null
      accessed: "2026-12-03"
      quote: "composite public key encryption based on ML-KEM"
    - url: "https://raw.githubusercontent.com/bcgit/bc-java/r1rv87/pg/src/test/java/org/bouncycastle/openpgp/test/PGPRFC9980KeyPairTest.java"
      title: "Bouncy Castle 1.87 RFC 9980 OpenPGP recipient keys"
      published: null
      accessed: "2026-12-28"
      quote: "return gen.generateMLKEM768X25519KeyPair();"
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: null
  algorithm: "ML-DSA + ECC, SLH-DSA"
  note: "RFC 9980 defines additional signing key types. Bouncy Castle 1.87 provides separate calls for ML-DSA with Ed25519 and for SLH-DSA."
  sources:
    - url: "https://www.rfc-editor.org/rfc/rfc9980.txt"
      title: "IETF RFC 9980"
      published: null
      accessed: "2026-12-03"
      quote: "composite public key signatures based on ML-DSA"
    - url: "https://raw.githubusercontent.com/bcgit/bc-java/r1rv87/pg/src/test/java/org/bouncycastle/openpgp/test/PGPRFC9980KeyPairTest.java"
      title: "Bouncy Castle 1.87 RFC 9980 OpenPGP signing keys"
      published: null
      accessed: "2026-12-28"
      quote: "return gen.generateMLDSA65Ed25519KeyPair();"
    - url: "https://raw.githubusercontent.com/bcgit/bc-java/r1rv87/pg/src/test/java/org/bouncycastle/openpgp/api/test/OpenPGPPQCKeyGenerationTest.java"
      title: "Bouncy Castle 1.87 OpenPGP SLH-DSA profile"
      published: null
      accessed: "2026-12-28"
      quote: "api.generateKey(creationTime).slhDsaShake128sMlKem768X25519Key(null).build()"
summary: "Choose a supported PQ recipient key and signing key separately."
last_verified: "2026-12-09"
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
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/bcgit/bc-java/r1rv87/pg/src/test/java/org/bouncycastle/openpgp/test/PGPRFC9980KeyPairTest.java"
    title: "Bouncy Castle 1.87 RFC 9980 OpenPGP recipient keys"
    published: null
    accessed: "2026-12-28"
    quote: "return gen.generateMLKEM768X25519KeyPair();"
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/bcgit/bc-java/r1rv87/pg/src/test/java/org/bouncycastle/openpgp/test/PGPRFC9980KeyPairTest.java"
    title: "Bouncy Castle 1.87 RFC 9980 OpenPGP signing keys"
    published: null
    accessed: "2026-12-28"
    quote: "return gen.generateMLDSA65Ed25519KeyPair();"
  - id: "signatures-setup-2"
    url: "https://raw.githubusercontent.com/bcgit/bc-java/r1rv87/pg/src/test/java/org/bouncycastle/openpgp/api/test/OpenPGPPQCKeyGenerationTest.java"
    title: "Bouncy Castle 1.87 OpenPGP SLH-DSA profile"
    published: null
    accessed: "2026-12-28"
    quote: "api.generateKey(creationTime).slhDsaShake128sMlKem768X25519Key(null).build()"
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
        note: "RFC 9980 defines composite encryption keys. For example, Bouncy Castle 1.87 provides an API to generate an ML-KEM-768 and X25519 recipient key."
        basis: primary
        since_version: null
        algorithm: ML-KEM + ECDH
        source_refs:
          - key-exchange-1
          - key-exchange-setup
      - role: local
        capability: signatures
        status: pq-opt-in
        note: "RFC 9980 defines additional signing key types. Bouncy Castle 1.87 provides separate calls for ML-DSA with Ed25519 and for SLH-DSA."
        basis: primary
        since_version: null
        algorithm: ML-DSA + ECC, SLH-DSA
        source_refs:
          - signatures-1
          - signatures-setup
          - signatures-setup-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Choose a supported PQ recipient key and signing key separately.
