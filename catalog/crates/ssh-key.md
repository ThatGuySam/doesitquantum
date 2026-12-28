---
schema_version: 3
description: This Rust crate reads and writes SSH keys and certificates and supports SSH signatures.
description_source: https://crates.io/api/v1/crates/ssh-key
latest_known_version: 0.7.1
latest_known_version_source: https://crates.io/api/v1/crates/ssh-key
latest_known_version_checked: 2026-12-20
status_changed: 2026-12-08
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/ssh-key
dependencies:
  - target: crates/argon2
    constraint: ^0.6
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: runtime
  - target: crates/bcrypt-pbkdf
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: runtime
  - target: crates/chacha20
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: build
  - target: crates/ctutils
    constraint: ^0.4.8
    usage: runtime
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: runtime
  - target: crates/curve25519-dalek
    constraint: ^5.1
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: runtime
  - target: crates/dsa
    constraint: ^0.7
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: runtime
  - target: crates/ed25519-dalek
    constraint: ^3
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: runtime
  - target: crates/getrandom
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: build
  - target: crates/hex
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: runtime
  - target: crates/hex-literal
    constraint: ^1
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: build
  - target: crates/hmac
    constraint: ^0.13
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: runtime
  - target: crates/ml-dsa
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: runtime
  - target: crates/p256
    constraint: ^0.14
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: runtime
  - target: crates/p384
    constraint: ^0.14
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: runtime
  - target: crates/p521
    constraint: ^0.14.1
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: runtime
  - target: crates/rand_core
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: runtime
  - target: crates/rsa
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: runtime
  - target: crates/sec1
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1.0.16
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: runtime
  - target: crates/serde_test
    constraint: ^1.0.177
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: build
  - target: crates/sha1
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: runtime
  - target: crates/sha2
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: runtime
  - target: crates/signature
    constraint: ^3
    usage: runtime
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: runtime
  - target: crates/ssh-cipher
    constraint: ^0.4
    usage: runtime
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: runtime
  - target: crates/ssh-encoding
    constraint: ^0.4.2
    usage: runtime
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: runtime
  - target: crates/zeroize
    constraint: ^1.9
    usage: runtime
    source: https://index.crates.io/ss/h-/ssh-key
    basis: declared
    phase: runtime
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
  requires:
    - flag
  status: "pq-opt-in"
  since_version: "0.7.0"
  algorithm: "ML-DSA-44 + Ed25519, ML-DSA-87 + P-384, standalone ML-DSA-44/65/87 (0.7.1+)"
  note: "Enable the mldsa44-ed25519 or mldsa87-p384 crate feature to sign and verify with the corresponding composite algorithm. From 0.7.1, enable mldsa-standalone for standalone ML-DSA-44, ML-DSA-65 or ML-DSA-87."
  sources:
    - id: standalone-signatures
      url: https://docs.rs/crate/ssh-key/0.7.1/source/CHANGELOG.md
      title: RustCrypto ssh-key 0.7.1 changelog
      published: null
      accessed: 2026-12-20
      quote: "Support standalone ML-DSA-44, ML-DSA-65, and ML-DSA-87 keys and signatures from `draft-sfluhrer-ssh-mldsa-08` with the `mldsa-standalone` feature."
    - id: current-defaults
      url: https://docs.rs/ssh-key/0.7.1/ssh_key/
      title: ssh-key 0.7.1 default features
      published: null
      accessed: 2026-12-20
      quote: "By default no SSH signature algorithms are enabled"
    - url: "https://docs.rs/crate/ssh-key/0.7.0/source/CHANGELOG.md"
      title: "RustCrypto ssh-key 0.7.0 changelog"
      published: null
      accessed: "2026-12-08"
      quote: "Support `ssh-mldsa44-ed25519` composite keys, signatures, and certificates,"
    - url: "https://docs.rs/crate/ssh-key/0.7.0/source/CHANGELOG.md"
      title: "RustCrypto ssh-key 0.7.0 changelog"
      published: null
      accessed: "2026-12-08"
      quote: "Support `ssh-mldsa87-p384` composite keys, signatures, and certificates from"
    - url: "https://docs.rs/ssh-key/0.7.0/ssh_key/"
      title: "ssh-key 0.7.0 signature feature documentation"
      published: null
      accessed: "2026-12-08"
      quote: "Use mldsa44-ed25519 or mldsa87-p384 to select a pair, or combine mldsa with crypto to enable both composites."
    - url: "https://docs.rs/ssh-key/0.7.0/ssh_key/"
      title: "ssh-key 0.7.0 default signature support"
      published: null
      accessed: "2026-12-08"
      quote: "By default no SSH signature algorithms are enabled"
summary: "Composite ML-DSA signatures are optional since 0.7.0. Version 0.7.1 adds standalone ML-DSA signatures through the mldsa-standalone feature."
last_verified: "2026-12-20"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://crates.io/api/v1/crates/ssh-key
    title: crates.io publisher metadata for ssh-key
    published: null
    accessed: '2026-12-03'
    quote: Pure Rust implementation of SSH key file format decoders/encoders as described in RFC4251/RFC4253 and OpenSSH key formats, as well as "sshsig" signatures
    id: key-exchange-1
  - url: "https://docs.rs/crate/ssh-key/0.7.0/source/CHANGELOG.md"
    title: "RustCrypto ssh-key 0.7.0 changelog"
    published: null
    accessed: "2026-12-08"
    quote: "Support `ssh-mldsa44-ed25519` composite keys, signatures, and certificates,"
    id: "signatures-1"
  - url: "https://docs.rs/crate/ssh-key/0.7.0/source/CHANGELOG.md"
    title: "RustCrypto ssh-key 0.7.0 changelog"
    published: null
    accessed: "2026-12-08"
    quote: "Support `ssh-mldsa87-p384` composite keys, signatures, and certificates from"
    id: "signatures-2"
  - url: "https://docs.rs/ssh-key/0.7.0/ssh_key/"
    title: "ssh-key 0.7.0 signature feature documentation"
    published: null
    accessed: "2026-12-08"
    quote: "Use mldsa44-ed25519 or mldsa87-p384 to select a pair, or combine mldsa with crypto to enable both composites."
    id: "signature-features"
  - url: "https://docs.rs/ssh-key/0.7.0/ssh_key/"
    title: "ssh-key 0.7.0 default signature support"
    published: null
    accessed: "2026-12-08"
    quote: "By default no SSH signature algorithms are enabled"
    id: "signature-defaults"
scopes:
  - id: primitive-api
    label: SSH key encoding and signing
    operation: primitive-api
    plane: data
    applies_when: ssh-key 0.7.0 or later with a composite signing feature, or 0.7.1 or later with mldsa-standalone.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Enable the mldsa44-ed25519 or mldsa87-p384 crate feature to sign and verify with the corresponding composite algorithm. From 0.7.1, enable mldsa-standalone for standalone ML-DSA-44, ML-DSA-65 or ML-DSA-87.
        basis: primary
        since_version: 0.7.0
        algorithm: ML-DSA-44 + Ed25519, ML-DSA-87 + P-384, standalone ML-DSA-44/65/87 (0.7.1+)
        source_refs:
          - signatures-1
          - signatures-2
          - signature-features
          - signature-defaults
          - standalone-signatures
          - current-defaults
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
versions:
  - version: 0.6.7
    released: null
    source: https://docs.rs/crate/ssh-key/0.6.7
    summary: "The 0.6.7 release supports classical SSH signatures."
    registry: crates/ssh-key
    dependencies:
      - target: crates/bcrypt-pbkdf
        constraint: ^0.10
        usage: possible
        source: https://crates.io/api/v1/crates/ssh-key/0.6.7/dependencies
      - target: crates/dsa
        constraint: ^0.6
        usage: possible
        source: https://crates.io/api/v1/crates/ssh-key/0.6.7/dependencies
      - target: crates/ed25519-dalek
        constraint: ^2
        usage: possible
        source: https://crates.io/api/v1/crates/ssh-key/0.6.7/dependencies
      - target: crates/num-bigint-dig
        constraint: ^0.8
        usage: possible
        source: https://crates.io/api/v1/crates/ssh-key/0.6.7/dependencies
      - target: crates/p256
        constraint: ^0.13
        usage: possible
        source: https://crates.io/api/v1/crates/ssh-key/0.6.7/dependencies
      - target: crates/p384
        constraint: ^0.13
        usage: possible
        source: https://crates.io/api/v1/crates/ssh-key/0.6.7/dependencies
      - target: crates/p521
        constraint: ^0.13.3
        usage: possible
        source: https://crates.io/api/v1/crates/ssh-key/0.6.7/dependencies
      - target: crates/rand_core
        constraint: ^0.6.4
        usage: possible
        source: https://crates.io/api/v1/crates/ssh-key/0.6.7/dependencies
      - target: crates/rsa
        constraint: ^0.9
        usage: possible
        source: https://crates.io/api/v1/crates/ssh-key/0.6.7/dependencies
      - target: crates/sec1
        constraint: ^0.7.3
        usage: possible
        source: https://crates.io/api/v1/crates/ssh-key/0.6.7/dependencies
      - target: crates/serde
        constraint: ^1
        usage: possible
        source: https://crates.io/api/v1/crates/ssh-key/0.6.7/dependencies
      - target: crates/sha1
        constraint: ^0.10
        usage: possible
        source: https://crates.io/api/v1/crates/ssh-key/0.6.7/dependencies
      - target: crates/sha2
        constraint: ^0.10.8
        usage: runtime
        source: https://crates.io/api/v1/crates/ssh-key/0.6.7/dependencies
      - target: crates/signature
        constraint: ^2
        usage: runtime
        source: https://crates.io/api/v1/crates/ssh-key/0.6.7/dependencies
      - target: crates/ssh-cipher
        constraint: ^0.2
        usage: runtime
        source: https://crates.io/api/v1/crates/ssh-key/0.6.7/dependencies
      - target: crates/ssh-encoding
        constraint: ^0.2
        usage: runtime
        source: https://crates.io/api/v1/crates/ssh-key/0.6.7/dependencies
      - target: crates/subtle
        constraint: ^2
        usage: runtime
        source: https://crates.io/api/v1/crates/ssh-key/0.6.7/dependencies
      - target: crates/zeroize
        constraint: ^1
        usage: runtime
        source: https://crates.io/api/v1/crates/ssh-key/0.6.7/dependencies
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
        - url: "https://docs.rs/crate/ssh-key/0.6.7/source/src/algorithm.rs"
          title: "ssh-key 0.6.7 algorithm source"
          published: null
          accessed: "2026-12-03"
          quote: "pub enum Algorithm"
    headline_scope: primitive-api
    scope_sources:
      - url: https://crates.io/api/v1/crates/ssh-key
        title: crates.io publisher metadata for ssh-key
        published: null
        accessed: '2026-12-03'
        quote: Pure Rust implementation of SSH key file format decoders/encoders as described in RFC4251/RFC4253 and OpenSSH key formats, as well as "sshsig" signatures
        id: key-exchange-1
      - url: https://docs.rs/crate/ssh-key/0.6.7/source/src/algorithm.rs
        title: ssh-key 0.6.7 algorithm source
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

Composite ML-DSA signatures are optional since 0.7.0. Version 0.7.1 adds standalone ML-DSA signatures through the mldsa-standalone feature.
