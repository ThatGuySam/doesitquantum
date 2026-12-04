---
schema_version: 2
id: "ssh-key"
name: "ssh-key"
kind: "package"
ecosystem: "crates"
vendor: "RustCrypto"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/ssh-key"
      title: "crates.io publisher metadata for ssh-key"
      published: null
      accessed: "2026-12-03"
      quote: "Pure Rust implementation of SSH key file format decoders/encoders as described in RFC4251/RFC4253 and OpenSSH key formats, as well as \"sshsig\" signatures"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The released key file and SSHSIG algorithm set is classical."
  sources:
    - url: "https://raw.githubusercontent.com/RustCrypto/SSH/master/ssh-key/src/algorithm.rs"
      title: "raw.githubusercontent.com · algorithm.rs"
      published: null
      accessed: "2026-12-03"
      quote: "pub enum Algorithm"
summary: "Check SSH key formats and optional SSH signatures where this dependency is used."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://crates.io/api/v1/crates/ssh-key
    title: crates.io publisher metadata for ssh-key
    published: null
    accessed: '2026-12-03'
    quote: Pure Rust implementation of SSH key file format decoders/encoders as described in RFC4251/RFC4253 and OpenSSH key formats, as well as "sshsig"
      signatures
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/RustCrypto/SSH/master/ssh-key/src/algorithm.rs
    title: raw.githubusercontent.com · algorithm.rs
    published: null
    accessed: '2026-12-03'
    quote: pub enum Algorithm
    id: signatures-1
  - id: registry-1
    url: https://index.crates.io/ss/h-/ssh-key
    title: ssh-key 0.6.7 registry dependency declaration
    quote: '"name":"ed25519-dalek","req":"^2"'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: primitive-api
    label: SSH key encoding and signing
    operation: primitive-api
    plane: data
    applies_when: Check SSH key formats and optional SSH signatures where this dependency is used.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: The released key file and SSHSIG algorithm set is classical.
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
        group: ed25519-dalek
        target: crates/ed25519-dalek
        version_constraint: ^2 (optional)
        applies_when: Check SSH key formats and optional SSH signatures where this dependency is used.
        feature: Optional Ed25519 support
        source_refs:
          - registry-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The 0.6.7 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

Check SSH key formats and optional SSH signatures where this dependency is used.
