---
schema_version: 3
description: Fast, disk space efficient package manager.
description_source: https://registry.npmjs.org/pnpm/latest
latest_known_version: 12.31.0
latest_known_version_source: https://registry.npmjs.org/pnpm/latest
latest_known_version_checked: 2026-12-26
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: npm/pnpm
id: "pnpm"
name: "pnpm"
kind: "package"
ecosystem: "npm"
vendor: "pnpm"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: pq-default
  since_version: null
  algorithm: X25519MLKEM768
  note: The native pnpm v12.28.0 registry HTTPS path uses reqwest with its Rustls feature, which enables AWS-LC. Rustls 0.23.48 prefers X25519MLKEM768. Negotiation still depends on the registry or HTTPS proxy peer.
  sources:
    - id: search-20261210-key-exchange-1
      url: https://raw.githubusercontent.com/pnpm/pnpm/v12.28.0/pnpm/crates/network/src/client_builder.rs
      title: raw.githubusercontent.com · src/client_builder.rs
      published: null
      accessed: 2026-12-11
      quote: Client::builder()
    - id: search-20261210-key-exchange-2
      url: https://raw.githubusercontent.com/pnpm/pnpm/v12.28.0/Cargo.toml
      title: raw.githubusercontent.com · v12.28.0/Cargo.toml
      published: null
      accessed: 2026-12-11
      quote: rustls = { version = "0.23.48"
    - id: search-20261210-key-exchange-3
      url: https://docs.rs/crate/reqwest/0.13.5/source/Cargo.toml
      title: docs.rs · source/Cargo.toml
      published: null
      accessed: 2026-12-11
      quote: '"rustls?/aws-lc-rs"'
    - id: search-20261210-key-exchange-4
      url: https://github.com/rustls/rustls/releases/tag/v/0.23.48
      title: github.com · v/0.23.48
      published: null
      accessed: 2026-12-11
      quote: The aws-lc-rs provider now prefers X25519MLKEM768 key exchange regardless of crate features.
    - id: search-20261210-key-exchange-5
      url: https://raw.githubusercontent.com/pnpm/pnpm/v12.28.0/Cargo.toml
      title: raw.githubusercontent.com · v12.28.0/Cargo.toml
      published: null
      accessed: 2026-12-11
      quote: '"gzip", "json", "rustls",'
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The native registry client uses reqwest and Rustls. Rustls can support ML-DSA certificates with AWS-LC, but the registry certificate chain and reqwest's platform-verifier path for each supported OS were not established.
  sources:
    - id: search-20261210-signatures-1
      url: https://raw.githubusercontent.com/pnpm/pnpm/v12.28.0/pnpm/crates/network/src/client_builder.rs
      title: raw.githubusercontent.com · src/client_builder.rs
      published: null
      accessed: 2026-12-11
      quote: Client::builder()
    - id: search-20261210-signatures-2
      url: https://raw.githubusercontent.com/pnpm/pnpm/v12.28.0/Cargo.toml
      title: raw.githubusercontent.com · v12.28.0/Cargo.toml
      published: null
      accessed: 2026-12-11
      quote: rustls = { version = "0.23.48"
    - id: search-20261210-signatures-3
      url: https://docs.rs/crate/reqwest/0.13.5/source/Cargo.toml
      title: docs.rs · source/Cargo.toml
      published: null
      accessed: 2026-12-11
      quote: '"rustls?/aws-lc-rs"'
    - id: search-20261210-signatures-4
      url: https://github.com/rustls/rustls/releases/tag/v/0.23.44
      title: github.com · v/0.23.44
      published: null
      accessed: 2026-12-11
      quote: Support for post-quantum secure ML-DSA certificates is now enabled by default in the aws-lc-rs crypto provider.
summary: Native pnpm registry HTTPS prefers hybrid ML-KEM. Registry certificate authentication depends on the trust path and the peer.
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://registry.npmjs.org/pnpm/latest
    title: npm publisher metadata for pnpm
    published: null
    accessed: 2026-12-03
    quote: Fast, disk space efficient package manager
    id: key-exchange-1
  - url: https://registry.npmjs.org/pnpm/latest
    title: npm publisher metadata for pnpm
    published: null
    accessed: 2026-12-03
    quote: Fast, disk space efficient package manager
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/pnpm/pnpm/v12.28.0/pnpm/crates/network/src/client_builder.rs
    title: pnpm native HTTP client
    published: null
    accessed: 2026-12-10
    quote: reqwest::Client
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: Registry HTTPS on the native pnpm v12.28.0 build with its stock HTTP client.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: The native pnpm v12.28.0 registry HTTPS path uses reqwest with its Rustls feature, which enables AWS-LC. Rustls 0.23.48 prefers X25519MLKEM768. Negotiation still depends on the registry or HTTPS proxy peer.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - search-20261210-key-exchange-1
          - search-20261210-key-exchange-2
          - search-20261210-key-exchange-3
          - search-20261210-key-exchange-4
          - search-20261210-key-exchange-5
      - role: client
        capability: signatures
        status: unknown
        note: The native registry client uses reqwest and Rustls. Rustls can support ML-DSA certificates with AWS-LC, but the registry certificate chain and reqwest's platform-verifier path for each supported OS were not established.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-20261210-signatures-1
          - search-20261210-signatures-2
          - search-20261210-signatures-3
          - search-20261210-signatures-4
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: pnpm native HTTP client
    operation: tls
    plane: data
    applies_when: HTTPS on the native pnpm build and its configured network client.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-3
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: The native pnpm v12.28.0 registry HTTPS path uses reqwest with its Rustls feature, which enables AWS-LC. Rustls 0.23.48 prefers X25519MLKEM768. Negotiation still depends on the registry or HTTPS proxy peer.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - search-20261210-key-exchange-1
          - search-20261210-key-exchange-2
          - search-20261210-key-exchange-3
          - search-20261210-key-exchange-4
          - search-20261210-key-exchange-5
      - role: client
        capability: signatures
        status: unknown
        note: The native registry client uses reqwest and Rustls. Rustls can support ML-DSA certificates with AWS-LC, but the registry certificate chain and reqwest's platform-verifier path for each supported OS were not established.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-20261210-signatures-1
          - search-20261210-signatures-2
          - search-20261210-signatures-3
          - search-20261210-signatures-4
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: crates/reqwest
        version_constraint: Provider used by the cited transport path
        applies_when: HTTPS on the native pnpm build and its configured network client.
        feature: pnpm native HTTP client
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: crates/reqwest
        version_constraint: Provider used by the cited transport path
        applies_when: HTTPS on the native pnpm build and its configured network client.
        feature: pnpm native HTTP client
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: npm/@pnpm/exe.android-arm64
    constraint: 12.31.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.31.0
    basis: declared
  - target: npm/@pnpm/exe.android-x64
    constraint: 12.31.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.31.0
    basis: declared
  - target: npm/@pnpm/exe.darwin-arm64
    constraint: 12.31.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.31.0
    basis: declared
  - target: npm/@pnpm/exe.darwin-x64
    constraint: 12.31.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.31.0
    basis: declared
  - target: npm/@pnpm/exe.freebsd-x64
    constraint: 12.31.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.31.0
    basis: declared
  - target: npm/@pnpm/exe.linux-arm64
    constraint: 12.31.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.31.0
    basis: declared
  - target: npm/@pnpm/exe.linux-arm64-musl
    constraint: 12.31.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.31.0
    basis: declared
  - target: npm/@pnpm/exe.linux-loong64
    constraint: 12.31.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.31.0
    basis: declared
  - target: npm/@pnpm/exe.linux-ppc64
    constraint: 12.31.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.31.0
    basis: declared
  - target: npm/@pnpm/exe.linux-riscv64
    constraint: 12.31.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.31.0
    basis: declared
  - target: npm/@pnpm/exe.linux-s390x
    constraint: 12.31.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.31.0
    basis: declared
  - target: npm/@pnpm/exe.linux-x64
    constraint: 12.31.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.31.0
    basis: declared
  - target: npm/@pnpm/exe.linux-x64-musl
    constraint: 12.31.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.31.0
    basis: declared
  - target: npm/@pnpm/exe.netbsd-x64
    constraint: 12.31.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.31.0
    basis: declared
  - target: npm/@pnpm/exe.win32-arm64
    constraint: 12.31.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.31.0
    basis: declared
  - target: npm/@pnpm/exe.win32-x64
    constraint: 12.31.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.31.0
    basis: declared
---

Native pnpm registry HTTPS prefers hybrid ML-KEM. Registry certificate authentication depends on the trust path and the peer.
