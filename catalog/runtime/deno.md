---
schema_version: 3
description: Deno is a runtime for JavaScript and TypeScript.
description_source: https://github.com/denoland/deno
latest_known_version: v2.9.10
latest_known_version_source: https://github.com/denoland/deno/releases.atom
latest_known_version_checked: 2026-12-23
status_changed: 2026-12-11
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
  status: pq-default
  since_version: 2.9.9
  algorithm: X25519MLKEM768
  note: Deno v2.9.9 pins rustls 0.23.48 and installs the AWS-LC provider at startup. The built-in TLS client uses the default rustls builder, whose AWS-LC provider prioritizes X25519MLKEM768 without a preference flag. A compatible peer is required. Web fetch and third-party or custom providers are separate.
  sources:
    - url: https://raw.githubusercontent.com/denoland/deno/v2.9.9/Cargo.toml
      title: Deno v2.9.9 Cargo.toml
      published: null
      accessed: 2026-12-11
      quote: rustls = { version = "=0.23.48", default-features = false, features = ["logging", "std", "tls12", "aws_lc_rs"] }
    - url: https://raw.githubusercontent.com/denoland/deno/v2.9.9/cli/lib.rs
      title: Deno v2.9.9 CLI default provider
      published: null
      accessed: 2026-12-11
      quote: rustls::crypto::aws_lc_rs::default_provider() .install_default() .unwrap();
    - url: https://raw.githubusercontent.com/rustls/rustls/v/0.23.48/rustls/src/crypto/aws_lc_rs/mod.rs
      title: rustls 0.23.48 AWS-LC TLS provider
      published: null
      accessed: 2026-12-11
      quote: "pub static DEFAULT_KX_GROUPS: &[&dyn SupportedKxGroup] = &[ kx_group::X25519MLKEM768,"
    - url: https://raw.githubusercontent.com/denoland/deno/v2.9.9/ext/tls/lib.rs
      title: Deno 2.9.9 native TLS client
      published: null
      accessed: 2026-12-11
      quote: ClientConfig::builder().with_root_certificates(root_cert_store.clone());
signatures:
  status: pq-opt-in
  requires: [setting]
  since_version: 2.9.9
  algorithm: ML-DSA-44/65/87
  note: Deno installs AWS-LC at startup. Its built-in TLS client uses the rustls AWS-LC verifier with ML-DSA-44/65/87. Using ML-DSA requires a compatible server credential and a chain trusted by the client. This covers the built-in TLS client, with web fetch and custom providers outside scope.
  sources:
    - url: https://raw.githubusercontent.com/denoland/deno/v2.9.9/Cargo.toml
      title: Deno v2.9.9 Cargo.toml
      published: null
      accessed: 2026-12-11
      quote: rustls = { version = "=0.23.48", default-features = false, features = ["logging", "std", "tls12", "aws_lc_rs"] }
    - url: https://raw.githubusercontent.com/denoland/deno/v2.9.9/cli/lib.rs
      title: Deno v2.9.9 CLI default provider
      published: null
      accessed: 2026-12-11
      quote: rustls::crypto::aws_lc_rs::default_provider() .install_default() .unwrap();
    - url: https://raw.githubusercontent.com/rustls/rustls/v/0.23.48/rustls/src/crypto/aws_lc_rs/mod.rs
      title: rustls 0.23.48 AWS-LC TLS provider
      published: null
      accessed: 2026-12-11
      quote: (SignatureScheme::ML_DSA_44, &[webpki_algs::ML_DSA_44]), (SignatureScheme::ML_DSA_65, &[webpki_algs::ML_DSA_65]), (SignatureScheme::ML_DSA_87, &[webpki_algs::ML_DSA_87]),
    - url: https://raw.githubusercontent.com/denoland/deno/v2.9.9/ext/tls/lib.rs
      title: Deno 2.9.9 native TLS client
      published: null
      accessed: 2026-12-11
      quote: ClientConfig::builder().with_root_certificates(root_cert_store.clone());
    - url: "https://raw.githubusercontent.com/denoland/deno/v2.9.9/cli/tsc/dts/lib.deno_net.d.ts"
      title: "Deno 2.9.9 connectTls additional trust roots"
      published: null
      accessed: "2026-12-28"
      quote: "const conn2 = await Deno.connectTls({ caCerts: [caCert], hostname: \"192.0.2.1\", port: 80 });"
summary: Deno 2.9.9’s built-in TLS client prefers X25519MLKEM768 by default with compatible servers. ML-DSA verification needs a trusted certificate chain. Web fetch and custom providers are separate.
last_verified: 2026-12-11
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
    accessed: 2026-12-03
    quote: rustls = { version = "=0.23.40", default-features = false
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/rustls/rustls/v/0.23.40/rustls/Cargo.toml
    title: Rustls 0.23.40 Cargo features
    published: null
    accessed: 2026-12-03
    quote: prefer-post-quantum = ["aws_lc_rs"]
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/rustls/rustls/v/0.23.40/rustls/src/crypto/aws_lc_rs/mod.rs
    title: raw.githubusercontent.com/rustls/rustls/v/0.23.40/rustls/src/crypto/aws_lc_rs/mod.rs
    published: null
    accessed: 2026-12-03
    quote: '#[cfg(not(feature = "prefer-post-quantum"))] kx_group::X25519MLKEM768,'
    id: key-exchange-3
  - id: search-key-exchange-1
    url: https://raw.githubusercontent.com/denoland/deno/v2.9.9/Cargo.toml
    title: Deno v2.9.9 Cargo.toml
    published: null
    accessed: 2026-12-11
    quote: rustls = { version = "=0.23.48", default-features = false, features = ["logging", "std", "tls12", "aws_lc_rs"] }
  - id: search-key-exchange-2
    url: https://raw.githubusercontent.com/denoland/deno/v2.9.9/cli/lib.rs
    title: Deno v2.9.9 CLI default provider
    published: null
    accessed: 2026-12-11
    quote: rustls::crypto::aws_lc_rs::default_provider() .install_default() .unwrap();
  - id: search-key-exchange-3
    url: https://raw.githubusercontent.com/rustls/rustls/v/0.23.48/rustls/src/crypto/aws_lc_rs/mod.rs
    title: rustls 0.23.48 AWS-LC TLS provider
    published: null
    accessed: 2026-12-11
    quote: "pub static DEFAULT_KX_GROUPS: &[&dyn SupportedKxGroup] = &[ kx_group::X25519MLKEM768,"
  - id: search-key-exchange-4
    url: https://raw.githubusercontent.com/denoland/deno/v2.9.9/ext/tls/lib.rs
    title: Deno 2.9.9 native TLS client
    published: null
    accessed: 2026-12-11
    quote: ClientConfig::builder().with_root_certificates(root_cert_store.clone());
  - id: search-signatures-1
    url: https://raw.githubusercontent.com/denoland/deno/v2.9.9/Cargo.toml
    title: Deno v2.9.9 Cargo.toml
    published: null
    accessed: 2026-12-11
    quote: rustls = { version = "=0.23.48", default-features = false, features = ["logging", "std", "tls12", "aws_lc_rs"] }
  - id: search-signatures-2
    url: https://raw.githubusercontent.com/denoland/deno/v2.9.9/cli/lib.rs
    title: Deno v2.9.9 CLI default provider
    published: null
    accessed: 2026-12-11
    quote: rustls::crypto::aws_lc_rs::default_provider() .install_default() .unwrap();
  - id: search-signatures-3
    url: https://raw.githubusercontent.com/rustls/rustls/v/0.23.48/rustls/src/crypto/aws_lc_rs/mod.rs
    title: rustls 0.23.48 AWS-LC TLS provider
    published: null
    accessed: 2026-12-11
    quote: (SignatureScheme::ML_DSA_44, &[webpki_algs::ML_DSA_44]), (SignatureScheme::ML_DSA_65, &[webpki_algs::ML_DSA_65]), (SignatureScheme::ML_DSA_87, &[webpki_algs::ML_DSA_87]),
  - id: search-signatures-4
    url: https://raw.githubusercontent.com/denoland/deno/v2.9.9/ext/tls/lib.rs
    title: Deno 2.9.9 native TLS client
    published: null
    accessed: 2026-12-11
    quote: ClientConfig::builder().with_root_certificates(root_cert_store.clone());
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/denoland/deno/v2.9.9/cli/tsc/dts/lib.deno_net.d.ts"
    title: "Deno 2.9.9 connectTls additional trust roots"
    published: null
    accessed: "2026-12-28"
    quote: "const conn2 = await Deno.connectTls({ caCerts: [caCert], hostname: \"192.0.2.1\", port: 80 });"
scopes:
  - id: tls
    label: Deno rustls-backed TLS
    operation: tls
    plane: data
    applies_when: Deno 2.9.9’s built-in TLS client prefers X25519MLKEM768 by default with compatible servers. ML-DSA verification needs a trusted certificate chain. Web fetch and custom providers are separate.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - search-key-exchange-1
      - search-key-exchange-2
      - search-key-exchange-3
      - search-key-exchange-4
      - search-signatures-1
      - search-signatures-2
      - search-signatures-3
      - search-signatures-4
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: Deno v2.9.9 pins rustls 0.23.48 and installs the AWS-LC provider at startup. The built-in TLS client uses the default rustls builder, whose AWS-LC provider prioritizes X25519MLKEM768 without a preference flag. A compatible peer is required. Web fetch and third-party or custom providers are separate.
        basis: primary
        since_version: 2.9.9
        algorithm: X25519MLKEM768
        source_refs:
          - search-key-exchange-1
          - search-key-exchange-2
          - search-key-exchange-3
          - search-key-exchange-4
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
      - role: client
        capability: signatures
        status: pq-opt-in
        note: Deno installs AWS-LC at startup. Its built-in TLS client uses the rustls AWS-LC verifier with ML-DSA-44/65/87. Using ML-DSA requires a compatible server credential and a chain trusted by the client. This covers the built-in TLS client, with web fetch and custom providers outside scope.
        basis: primary
        since_version: 2.9.9
        algorithm: ML-DSA-44/65/87
        source_refs:
          - search-signatures-1
          - search-signatures-2
          - search-signatures-3
          - search-signatures-4
          - signatures-setup
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: rustls
        target: crates/rustls
        version_constraint: rustls 0.23.48 in Deno 2.9.9
        applies_when: The built-in TLS client uses the AWS-LC provider installed at startup.
        feature: Deno rustls transport
        source_refs:
          - search-key-exchange-1
          - search-key-exchange-2
          - search-key-exchange-3
          - search-key-exchange-4
        selection: selected
        evaluation:
          status: met
          note: Deno 2.9.9 installs AWS-LC, which prioritizes X25519MLKEM768 in rustls 0.23.48. Negotiation requires a compatible peer.
          bound_version: 0.23.48 in Deno 2.9.9
          source_refs:
            - search-key-exchange-1
            - search-key-exchange-2
            - search-key-exchange-3
            - search-key-exchange-4
---

Deno 2.9.9’s built-in TLS client prefers X25519MLKEM768 by default with compatible servers. ML-DSA verification needs a trusted certificate chain. Web fetch and custom providers are separate.

## Official statements

- [Deno 2.8.3 release notes](<https://github.com/denoland/deno/releases/tag/v2.8.3>) · 2026-06-11
- [Web Platform APIs](<https://docs.deno.com/runtime/reference/web_platform_apis/>) · read 2026-12-03
