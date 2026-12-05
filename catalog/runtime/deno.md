---
schema_version: 3
description: Deno is a runtime for JavaScript and TypeScript.
description_source: https://github.com/denoland/deno
latest_known_version: v2.9.8
latest_known_version_source: https://api.github.com/repos/denoland/deno/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "deno"
name: "Deno"
kind: "runtime"
ecosystem: "runtime"
vendor: "Deno"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "needs-info"
  since_version: null
  algorithm: null
  note: "Deno 2.9.8 selects Rustls with AWS-LC and disables that dependency’s default features. Rustls offers the hybrid with AWS-LC, but the resolved features decide its preference in a specific build."
  sources:
    - url: "https://raw.githubusercontent.com/denoland/deno/v2.9.8/Cargo.toml"
      title: "raw.githubusercontent.com/denoland/deno/v2.9.8/Cargo.toml"
      published: null
      accessed: "2026-12-03"
      quote: "rustls = { version = \"=0.23.40\", default-features = false"
    - url: "https://raw.githubusercontent.com/rustls/rustls/v/0.23.40/rustls/Cargo.toml"
      title: "Rustls 0.23.40 Cargo features"
      published: null
      accessed: "2026-12-03"
      quote: "prefer-post-quantum = [\"aws_lc_rs\"]"
    - url: "https://raw.githubusercontent.com/rustls/rustls/v/0.23.40/rustls/src/crypto/aws_lc_rs/mod.rs"
      title: "raw.githubusercontent.com/rustls/rustls/v/0.23.40/rustls/src/crypto/aws_lc_rs/mod.rs"
      published: null
      accessed: "2026-12-03"
      quote: "#[cfg(not(feature = \"prefer-post-quantum\"))] kx_group::X25519MLKEM768,"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The release’s TLS signature selection and matching credentials were not established."
  sources: []
summary: "Check Deno’s enabled rustls features and effective provider."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "docs.deno.com"
  - "github.com/denoland"
statements:
  - url: "https://github.com/denoland/deno/releases/tag/v2.8.3"
    title: "Deno 2.8.3 release notes"
    published: "2026-06-11"
    accessed: "2026-12-03"
    quote: "feat(ext/crypto): support ML-DSA JWK import/export (#34914)"
    publisher: "Deno"
    kind: "release-notes"
  - url: "https://docs.deno.com/runtime/reference/web_platform_apis/"
    title: "Web Platform APIs"
    publisher: "Deno"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Deno 2.9 implements the NIST post-quantum algorithms from the WICG Modern Algorithms in the Web Cryptography API draft: ML-DSA and SLH-DSA signatures, and ML-KEM key encapsulation."
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/denoland/deno/v2.9.8/Cargo.toml
    title: raw.githubusercontent.com/denoland/deno/v2.9.8/Cargo.toml
    published: null
    accessed: '2026-12-03'
    quote: rustls = { version = "=0.23.40", default-features = false
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/rustls/rustls/v/0.23.40/rustls/Cargo.toml
    title: Rustls 0.23.40 Cargo features
    published: null
    accessed: '2026-12-03'
    quote: prefer-post-quantum = ["aws_lc_rs"]
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/rustls/rustls/v/0.23.40/rustls/src/crypto/aws_lc_rs/mod.rs
    title: raw.githubusercontent.com/rustls/rustls/v/0.23.40/rustls/src/crypto/aws_lc_rs/mod.rs
    published: null
    accessed: '2026-12-03'
    quote: '#[cfg(not(feature = "prefer-post-quantum"))] kx_group::X25519MLKEM768,'
    id: key-exchange-3
scopes:
  - id: tls
    label: Deno rustls-backed TLS
    operation: tls
    plane: data
    applies_when: Check Deno’s enabled rustls features and effective provider.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        note: Deno pins rustls and changes group ordering through feature selection. Verify the shipped build and provider.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
      - role: server
        capability: key_exchange
        status: needs-info
        note: Deno pins rustls and changes group ordering through feature selection. Verify the shipped build and provider.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: rustls
        target: crates/rustls
        version_constraint: rustls 0.23.40 in the documented manifest
        applies_when: Check Deno’s enabled rustls features and effective provider.
        feature: Deno rustls transport
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
        selection: selected
        evaluation:
          status: unresolved
          note: The manifest names rustls and its features. PQ preference depends on the selected crypto provider and group order.
---

Check Deno’s enabled rustls features and effective provider.

## Official statements

- [Deno 2.8.3 release notes](<https://github.com/denoland/deno/releases/tag/v2.8.3>) · 2026-06-11
- [Web Platform APIs](<https://docs.deno.com/runtime/reference/web_platform_apis/>) · read 2026-12-03
