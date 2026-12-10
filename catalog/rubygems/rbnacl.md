---
schema_version: 3
description: The Networking and Cryptography.
description_source: https://rubygems.org/api/v1/gems/rbnacl.json
latest_known_version: 7.1.2
latest_known_version_source: https://rubygems.org/api/v1/gems/rbnacl.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: rubygems/rbnacl
id: "rbnacl"
name: "rbnacl"
kind: "package"
ecosystem: "rubygems"
vendor: "RubyCrypto"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The public-key box uses X25519 with NaCl encryption."
  sources:
    - url: "https://raw.githubusercontent.com/RubyCrypto/rbnacl/master/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "Curve25519"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The signing API uses Ed25519."
  sources:
    - url: "https://raw.githubusercontent.com/RubyCrypto/rbnacl/master/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "Ed25519"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://raw.githubusercontent.com/RubyCrypto/rbnacl/master/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: Curve25519
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/RubyCrypto/rbnacl/master/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: Ed25519
    id: signatures-1
scopes:
  - id: primitive-api
    label: Ruby NaCl public-key APIs
    operation: primitive-api
    plane: data
    applies_when: Review the package’s key exchange and signature paths where it is used.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: The public-key box uses X25519 with NaCl encryption.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: The signing API uses Ed25519.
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
        group: libsodium
        target: tool/libsodium
        version_constraint: The libsodium version bound to RbNaCl
        applies_when: Review the package’s key exchange and signature paths where it is used.
        feature: Native libsodium public-key library
        source_refs:
          - key-exchange-1
        selection: selected
        evaluation:
          status: unresolved
          note: Check the native version and the specific primitive that the binding calls.
dependencies:
  - target: rubygems/ffi
    constraint: ~> 1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rbnacl/versions/7.1.2.json
    basis: declared
---

Review the package’s key exchange and signature paths where it is used.
