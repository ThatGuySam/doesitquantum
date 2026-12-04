---
schema_version: 3
description: A simple, secure, and modern encryption library.
description_source: https://crates.io/api/v1/crates/age
latest_known_version: 0.13.0
latest_known_version_source: https://crates.io/api/v1/crates/age
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/age
id: "age"
name: "age"
kind: "package"
ecosystem: "crates"
vendor: "str4d"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "0.12.0"
  algorithm: "ML-KEM-768 with P-256 and X-Wing"
  note: "The first tagged recipient was encryption-only. Version 0.13.0 adds native X-Wing recipients and identities. Classical APIs remain enabled by default in that library release."
  sources:
    - url: "https://github.com/str4d/rage/releases/tag/v0.12.0"
      title: "str4d/rage v0.12.0 release notes"
      published: "2026-07-13"
      accessed: "2026-12-03"
      quote: "age::tagpq::Recipient"
    - url: "https://github.com/str4d/rage/releases/tag/v0.13.0"
      title: "rage and age 0.13.0 release notes"
      published: "2026-12-01"
      accessed: "2026-12-03"
      quote: "Support for new native age recipient types: age::pq::{Identity, Recipient}"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/age"
      title: "crates.io publisher metadata for age"
      published: null
      accessed: "2026-12-03"
      quote: "A simple, secure, and modern encryption library."
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: file-encryption
scope_sources:
  - url: https://github.com/str4d/rage/releases/tag/v0.12.0
    title: str4d/rage v0.12.0 release notes
    published: '2026-07-13'
    accessed: '2026-12-03'
    quote: age::tagpq::Recipient
    id: key-exchange-1
  - url: https://github.com/str4d/rage/releases/tag/v0.13.0
    title: rage and age 0.13.0 release notes
    published: '2026-12-01'
    accessed: '2026-12-03'
    quote: 'Support for new native age recipient types: age::pq::{Identity, Recipient}'
    id: key-exchange-2
  - url: https://crates.io/api/v1/crates/age
    title: crates.io publisher metadata for age
    published: null
    accessed: '2026-12-03'
    quote: A simple, secure, and modern encryption library.
    id: signatures-1
  - id: registry-1
    url: https://index.crates.io/3/a/age
    title: age 0.13.0 registry dependency declaration
    quote: '"name":"ml-kem","req":"^0.3"'
    published: null
    accessed: '2026-12-03'
  - id: registry-2
    url: https://index.crates.io/3/a/age
    title: age 0.13.0 registry dependency declaration
    quote: '"name":"x25519-dalek","req":"^3"'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: file-encryption
    label: age Rust file encryption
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
      - registry-1
      - registry-2
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: The first tagged recipient was encryption-only. Version 0.13.0 adds native X-Wing recipients and identities. Classical APIs remain enabled
          by default in that library release.
        basis: primary
        since_version: 0.12.0
        algorithm: ML-KEM-768 with P-256 and X-Wing
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: local
        capability: signatures
        status: not-applicable
        note: Check the recorded algorithm, minimum version and provider for the feature you use.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: local
        capability: key_exchange
        group: ml-kem
        target: crates/ml-kem
        version_constraint: ^0.3
        applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
        feature: ML-KEM implementation used by the PQ recipient path
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.13.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
      - id: requirement-2
        role: local
        capability: key_exchange
        group: x25519-dalek
        target: crates/x25519-dalek
        version_constraint: ^3
        applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
        feature: X25519 component of the hybrid recipient construction
        source_refs:
          - registry-2
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.13.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

Check the recorded algorithm, minimum version and provider for the feature you use.
