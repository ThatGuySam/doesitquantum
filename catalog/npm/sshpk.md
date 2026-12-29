---
schema_version: 3
description: A library for finding and using SSH public keys.
description_source: https://registry.npmjs.org/sshpk/latest
latest_known_version: 1.18.0
latest_known_version_source: https://registry.npmjs.org/sshpk/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/sshpk
id: "sshpk"
name: "sshpk"
kind: "package"
ecosystem: "npm"
vendor: "TritonDataCenter"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "This package exposes Diffie–Hellman on classical keys."
  sources:
    - url: "https://raw.githubusercontent.com/joyent/node-sshpk/master/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "createDiffieHellman"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The supported key types are classical."
  sources:
    - url: "https://raw.githubusercontent.com/joyent/node-sshpk/master/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "ed25519"
summary: "The sshpk library exposes classical Diffie–Hellman key agreement and supports SSH signing keys such as Ed25519."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://raw.githubusercontent.com/joyent/node-sshpk/master/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: createDiffieHellman
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/joyent/node-sshpk/master/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: ed25519
    id: signatures-1
  - id: registry-1
    url: https://registry.npmjs.org/sshpk/1.18.0
    title: sshpk 1.18.0 registry dependency declaration
    quote: '"tweetnacl":"~0.14.0"'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: primitive-api
    label: SSH keys and signatures
    operation: primitive-api
    plane: data
    applies_when: The application uses sshpk for Diffie–Hellman key agreement or SSH signature operations.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: This package exposes Diffie–Hellman on classical keys.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: The supported key types are classical.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: requirement-1
        role: local
        capability: signatures
        group: tweetnacl
        target: npm/tweetnacl
        version_constraint: ~0.14.0
        applies_when: The application uses TweetNaCl through sshpk for Ed25519 signatures.
        feature: Ed25519 implementation
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 1.18.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: npm/asn1
    constraint: ~0.2.3
    usage: runtime
    source: https://registry.npmjs.org/sshpk/1.18.0
    basis: declared
  - target: npm/assert-plus
    constraint: ^1.0.0
    usage: runtime
    source: https://registry.npmjs.org/sshpk/1.18.0
    basis: declared
  - target: npm/bcrypt-pbkdf
    constraint: ^1.0.0
    usage: runtime
    source: https://registry.npmjs.org/sshpk/1.18.0
    basis: declared
  - target: npm/dashdash
    constraint: ^1.12.0
    usage: runtime
    source: https://registry.npmjs.org/sshpk/1.18.0
    basis: declared
  - target: npm/ecc-jsbn
    constraint: ~0.1.1
    usage: runtime
    source: https://registry.npmjs.org/sshpk/1.18.0
    basis: declared
  - target: npm/getpass
    constraint: ^0.1.1
    usage: runtime
    source: https://registry.npmjs.org/sshpk/1.18.0
    basis: declared
  - target: npm/jsbn
    constraint: ~0.1.0
    usage: runtime
    source: https://registry.npmjs.org/sshpk/1.18.0
    basis: declared
  - target: npm/safer-buffer
    constraint: ^2.0.2
    usage: runtime
    source: https://registry.npmjs.org/sshpk/1.18.0
    basis: declared
  - target: npm/tweetnacl
    constraint: ~0.14.0
    usage: runtime
    source: https://registry.npmjs.org/sshpk/1.18.0
    basis: declared
---

The sshpk library exposes classical Diffie–Hellman key agreement and supports SSH signing keys such as Ed25519.
