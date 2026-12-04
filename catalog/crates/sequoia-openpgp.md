---
schema_version: 3
description: OpenPGP data types and associated machinery.
description_source: https://crates.io/api/v1/crates/sequoia-openpgp
latest_known_version: 2.5.1
latest_known_version_source: https://crates.io/api/v1/crates/sequoia-openpgp
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/sequoia-openpgp
id: "sequoia-openpgp"
name: "sequoia-openpgp"
kind: "package"
ecosystem: "crates"
vendor: "Project maintainers"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "2.4.0"
  algorithm: "ML-KEM with X25519 or X448"
  note: "Use OpenSSL or the experimental RustCrypto backend and choose an RFC 9980 recipient. A PQ prerelease shipped as 2.2.0-pqc.1."
  sources:
    - url: "https://docs.rs/crate/sequoia-openpgp/2.4.0/source/NEWS"
      title: "docs.rs · Sequoia OpenPGP 2.4.0 release notes"
      published: null
      accessed: "2026-12-03"
      quote: "Key6::generate_mlkem768_x25519"
    - url: "https://docs.rs/crate/sequoia-openpgp/2.2.0-pqc.1/source/NEWS"
      title: "docs.rs · NEWS"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA, SLH-DSA, and ML-KEM."
signatures:
  status: "pq-opt-in"
  since_version: "2.4.0"
  algorithm: "ML-DSA hybrids and SLH-DSA"
  note: "Choose a supported backend and a compatible signing key. A PQ prerelease shipped as 2.2.0-pqc.1."
  sources:
    - url: "https://docs.rs/crate/sequoia-openpgp/2.4.0/source/NEWS"
      title: "docs.rs · Sequoia OpenPGP 2.4.0 release notes"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA, SLH-DSA, and ML-KEM."
    - url: "https://docs.rs/crate/sequoia-openpgp/2.2.0-pqc.1/source/NEWS"
      title: "docs.rs · NEWS"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA, SLH-DSA, and ML-KEM."
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: file-encryption
scope_sources:
  - url: https://docs.rs/crate/sequoia-openpgp/2.4.0/source/NEWS
    title: docs.rs · Sequoia OpenPGP 2.4.0 release notes
    published: null
    accessed: '2026-12-03'
    quote: Key6::generate_mlkem768_x25519
    id: key-exchange-1
  - url: https://docs.rs/crate/sequoia-openpgp/2.2.0-pqc.1/source/NEWS
    title: docs.rs · NEWS
    published: null
    accessed: '2026-12-03'
    quote: ML-DSA, SLH-DSA, and ML-KEM.
    id: key-exchange-2
  - url: https://docs.rs/crate/sequoia-openpgp/2.4.0/source/NEWS
    title: docs.rs · Sequoia OpenPGP 2.4.0 release notes
    published: null
    accessed: '2026-12-03'
    quote: ML-DSA, SLH-DSA, and ML-KEM.
    id: signatures-1
  - url: https://docs.rs/crate/sequoia-openpgp/2.2.0-pqc.1/source/NEWS
    title: docs.rs · NEWS
    published: null
    accessed: '2026-12-03'
    quote: ML-DSA, SLH-DSA, and ML-KEM.
    id: signatures-2
  - id: registry-1
    url: https://index.crates.io/se/qu/sequoia-openpgp
    title: sequoia-openpgp 2.5.1 registry dependency declaration
    quote: '"name":"ml-kem","req":"^0.3.2"'
    published: null
    accessed: '2026-12-03'
  - id: registry-2
    url: https://index.crates.io/se/qu/sequoia-openpgp
    title: sequoia-openpgp 2.5.1 registry dependency declaration
    quote: '"name":"ml-dsa","req":"^0.1.1"'
    published: null
    accessed: '2026-12-03'
  - id: registry-3
    url: https://index.crates.io/se/qu/sequoia-openpgp
    title: sequoia-openpgp 2.5.1 registry dependency declaration
    quote: '"name":"slh-dsa","req":"^0.0.3"'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: file-encryption
    label: Sequoia OpenPGP file encryption and signatures
    operation: file-encryption
    plane: at-rest
    applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - signatures-2
      - registry-1
      - registry-2
      - registry-3
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: Use OpenSSL or the experimental RustCrypto backend and choose an RFC 9980 recipient. A PQ prerelease shipped as 2.2.0-pqc.1.
        basis: primary
        since_version: 2.4.0
        algorithm: ML-KEM with X25519 or X448
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Choose a supported backend and a compatible signing key. A PQ prerelease shipped as 2.2.0-pqc.1.
        basis: primary
        since_version: 2.4.0
        algorithm: ML-DSA hybrids and SLH-DSA
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: requirement-1
        role: local
        capability: key_exchange
        group: ml-kem
        target: crates/ml-kem
        version_constraint: ^0.3.2 (optional)
        applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
        feature: Optional ML-KEM primitive
        source_refs:
          - registry-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The 2.5.1 registry record declares this package. Check the installed version and selected configuration for the named operation.
      - id: requirement-2
        role: local
        capability: signatures
        group: ml-dsa
        target: crates/ml-dsa
        version_constraint: ^0.1.1 (optional)
        applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
        feature: Optional ML-DSA primitive
        source_refs:
          - registry-2
        selection: eligible
        evaluation:
          status: unresolved
          note: The 2.5.1 registry record declares this package. Check the installed version and selected configuration for the named operation.
      - id: requirement-3
        role: local
        capability: signatures
        group: slh-dsa
        target: crates/slh-dsa
        version_constraint: ^0.0.3 (optional)
        applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
        feature: Optional SLH-DSA primitive
        source_refs:
          - registry-3
        selection: eligible
        evaluation:
          status: unresolved
          note: The 2.5.1 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

Check the recorded algorithm, minimum version and provider for the feature you use.
