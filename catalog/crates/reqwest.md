---
schema_version: 3
description: Higher level HTTP client library.
description_source: https://crates.io/api/v1/crates/reqwest
latest_known_version: 0.13.5
latest_known_version_source: https://crates.io/api/v1/crates/reqwest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: crates/reqwest
id: "reqwest"
name: "reqwest"
kind: "package"
ecosystem: "crates"
vendor: "seanmonstar"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: needs-info
  since_version: null
  algorithm: null
  note: The default features select Rustls. With native-tls also enabled and HTTP/3 disabled, the default builder selects native-tls. Calling tls_backend_rustls selects Rustls explicitly. That path uses the process provider first, then AWS-LC if enabled. A rustls-no-provider build without the AWS-LC feature needs an installed provider.
  sources:
    - url: https://docs.rs/reqwest/0.13.5/reqwest/tls/
      title: reqwest 0.13.5 TLS documentation
      published: null
      accessed: 2026-12-03
      quote: uses rustls
    - url: https://raw.githubusercontent.com/seanmonstar/reqwest/v0.13.5/Cargo.toml
      title: reqwest 0.13.5 TLS feature definitions
      published: null
      accessed: 2026-12-27
      quote: rustls = ["__rustls-aws-lc-rs", "dep:rustls-platform-verifier", "__rustls"]
    - id: req-default
      url: https://raw.githubusercontent.com/seanmonstar/reqwest/de55373434f07f42926599dbb5a88550d8e55112/Cargo.toml
      title: reqwest 0.13.5 Cargo.toml
      published: null
      accessed: 2026-12-29
      quote: |-
        default = ["default-tls", "charset", "http2", "system-proxy"]

        default-tls = ["rustls"]
    - id: req-backend
      url: https://raw.githubusercontent.com/seanmonstar/reqwest/de55373434f07f42926599dbb5a88550d8e55112/src/tls.rs
      title: reqwest 0.13.5 src/tls.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        impl Default for TlsBackend {
            fn default() -> TlsBackend {
                #[cfg(any(
                    all(feature = "__rustls", not(feature = "__native-tls")),
                    feature = "http3"
                ))]
                {
                    TlsBackend::Rustls
                }

                #[cfg(all(feature = "__native-tls", not(feature = "http3")))]
                {
                    TlsBackend::NativeTls
                }
            }
    - id: req-installed
      url: https://raw.githubusercontent.com/seanmonstar/reqwest/de55373434f07f42926599dbb5a88550d8e55112/src/async_impl/client.rs
      title: reqwest 0.13.5 src/async_impl/client.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        let provider = rustls::crypto::CryptoProvider::get_default()
                                .map(|arc| arc.clone())
                                .unwrap_or_else(default_rustls_crypto_provider);
    - id: req-aws-provider
      url: https://raw.githubusercontent.com/seanmonstar/reqwest/de55373434f07f42926599dbb5a88550d8e55112/src/async_impl/client.rs
      title: reqwest 0.13.5 src/async_impl/client.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        #[cfg(feature = "__rustls-aws-lc-rs")]
            Arc::new(rustls::crypto::aws_lc_rs::default_provider())
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The ordinary Rustls path uses rustls-platform-verifier. The active verifier and the server’s credentials determine which handshake signatures the client can accept.
  sources:
    - id: req-verifier
      url: https://raw.githubusercontent.com/seanmonstar/reqwest/de55373434f07f42926599dbb5a88550d8e55112/src/async_impl/client.rs
      title: reqwest 0.13.5 src/async_impl/client.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        let verifier = if config.root_certs.is_empty() {
                                    rustls_platform_verifier::Verifier::new(provider)
summary: Reqwest 0.13.5 defaults to Rustls on native targets. An installed Rustls provider takes precedence over the AWS-LC fallback. Cargo features and the client builder can change the TLS backend.
last_verified: "2026-12-27"
confidence: "primary"
headline_scope: tls
scope_sources:
  - id: registry-1
    url: https://index.crates.io/re/qw/reqwest
    title: reqwest 0.13.5 registry dependency declaration
    quote: '"name":"rustls","req":"^0.23.4"'
    published: null
    accessed: 2026-12-03
  - id: registry-2
    url: https://index.crates.io/re/qw/reqwest
    title: reqwest 0.13.5 registry dependency declaration
    quote: '"name":"native-tls-crate","req":"^0.2.16"'
    published: null
    accessed: 2026-12-03
  - id: reqwest-features
    url: https://raw.githubusercontent.com/seanmonstar/reqwest/v0.13.5/Cargo.toml
    title: reqwest 0.13.5 TLS feature definitions
    published: null
    accessed: 2026-12-27
    quote: rustls = ["__rustls-aws-lc-rs", "dep:rustls-platform-verifier", "__rustls"]
  - id: req-start
    url: https://raw.githubusercontent.com/seanmonstar/reqwest/de55373434f07f42926599dbb5a88550d8e55112/src/async_impl/client.rs
    title: reqwest 0.13.5 src/async_impl/client.rs
    published: null
    accessed: 2026-12-29
    quote: "tls: TlsBackend::default(),"
  - id: req-force
    url: https://raw.githubusercontent.com/seanmonstar/reqwest/de55373434f07f42926599dbb5a88550d8e55112/src/async_impl/client.rs
    title: reqwest 0.13.5 src/async_impl/client.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      pub fn tls_backend_rustls(mut self) -> ClientBuilder {
              self.config.tls = TlsBackend::Rustls;
  - id: req-custom
    url: https://raw.githubusercontent.com/seanmonstar/reqwest/de55373434f07f42926599dbb5a88550d8e55112/src/tls.rs
    title: reqwest 0.13.5 src/tls.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      //! Like `rustls`, but without a built-in crypto provider. This is useful when
      //! you want to supply your own [rustls CryptoProvider][], for example to use
      //! [ring][] instead of the default `aws-lc-rs`.
      //!
      //! **You must install a crypto provider before building a `Client`.** If none
      //! is installed the client will panic at construction time. Install one via
  - id: req-aws
    url: https://raw.githubusercontent.com/seanmonstar/reqwest/de55373434f07f42926599dbb5a88550d8e55112/Cargo.toml
    title: reqwest 0.13.5 Cargo.toml
    published: null
    accessed: 2026-12-29
    quote: __rustls-aws-lc-rs = ["hyper-rustls?/aws-lc-rs", "tokio-rustls?/aws-lc-rs", "rustls?/aws-lc-rs", "quinn?/rustls-aws-lc-rs"]
  - id: req-builder
    url: https://raw.githubusercontent.com/seanmonstar/reqwest/de55373434f07f42926599dbb5a88550d8e55112/src/async_impl/client.rs
    title: reqwest 0.13.5 src/async_impl/client.rs
    published: null
    accessed: 2026-12-29
    quote: rustls::ClientConfig::builder_with_provider(provider.clone())
  - id: req-rustls
    url: https://raw.githubusercontent.com/seanmonstar/reqwest/de55373434f07f42926599dbb5a88550d8e55112/Cargo.toml
    title: reqwest 0.13.5 Cargo.toml
    published: null
    accessed: 2026-12-29
    quote: rustls = { version = "0.23.4", optional = true, default-features = false, features = ["std", "tls12"] }
  - id: req-chain
    url: https://raw.githubusercontent.com/seanmonstar/reqwest/de55373434f07f42926599dbb5a88550d8e55112/Cargo.toml
    title: reqwest 0.13.5 Cargo.toml
    published: null
    accessed: 2026-12-29
    quote: |-
      hyper-rustls = { version = "0.27.0", default-features = false, optional = true, features = ["http1", "tls12"] }
      rustls = { version = "0.23.4", optional = true, default-features = false, features = ["std", "tls12"] }
      tokio-rustls = { version = "0.26", optional = true, default-features = false, features = ["tls12"] }
  - id: req-connect
    url: https://raw.githubusercontent.com/seanmonstar/reqwest/de55373434f07f42926599dbb5a88550d8e55112/src/async_impl/client.rs
    title: reqwest 0.13.5 src/async_impl/client.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      ConnectorBuilder::new_rustls_tls(
                              http,
                              tls,
  - id: req-connector
    url: https://raw.githubusercontent.com/seanmonstar/reqwest/de55373434f07f42926599dbb5a88550d8e55112/src/connect.rs
    title: reqwest 0.13.5 src/connect.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      let mut http = hyper_rustls::HttpsConnector::from((http, tls));
                      let io = http.call(dst).await?;
  - id: req-tls
    url: https://raw.githubusercontent.com/seanmonstar/reqwest/de55373434f07f42926599dbb5a88550d8e55112/Cargo.toml
    title: reqwest 0.13.5 Cargo.toml
    published: null
    accessed: 2026-12-29
    quote: |-
      rustls = ["__rustls-aws-lc-rs", "dep:rustls-platform-verifier", "__rustls"]
      rustls-no-provider = ["dep:rustls-platform-verifier", "__rustls"]
  - id: hyper-tokio
    url: https://raw.githubusercontent.com/rustls/hyper-rustls/4f08d9279c903c94625db5b66ea9e82eb4df0c62/src/connector.rs
    title: hyper-rustls 0.27.11 src/connector.rs
    published: null
    accessed: 2026-12-29
    quote: use tokio_rustls::TlsConnector;
  - id: hyper-connect
    url: https://raw.githubusercontent.com/rustls/hyper-rustls/4f08d9279c903c94625db5b66ea9e82eb4df0c62/src/connector.rs
    title: hyper-rustls 0.27.11 src/connector.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      TlsConnector::from(cfg)
                          .connect(hostname, TokioIo::new(tcp))
  - id: tokio-config
    url: https://raw.githubusercontent.com/rustls/tokio-rustls/8aebb7c9556ea8024c1b974b84a4a6f2e306889a/src/client.rs
    title: tokio-rustls 0.26.6 src/client.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      /// A wrapper around a `rustls::ClientConfig`, providing an async `connect` method.
      #[derive(Clone)]
      pub struct TlsConnector {
          inner: Arc<ClientConfig>,
  - id: aws-provider
    url: https://raw.githubusercontent.com/rustls/rustls/b2228364e2f5165f81be82d9d1e8f871a22cf190/rustls/src/crypto/aws_lc_rs/mod.rs
    title: rustls 0.23.49 src/crypto/aws_lc_rs/mod.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      pub fn default_provider() -> CryptoProvider {
          CryptoProvider {
              cipher_suites: DEFAULT_CIPHER_SUITES.to_vec(),
              kx_groups: default_kx_groups(),
              signature_verification_algorithms: SUPPORTED_SIG_ALGS,
              secure_random: &AwsLcRs,
  - id: aws-normal
    url: https://raw.githubusercontent.com/rustls/rustls/b2228364e2f5165f81be82d9d1e8f871a22cf190/rustls/src/crypto/aws_lc_rs/mod.rs
    title: rustls 0.23.49 src/crypto/aws_lc_rs/mod.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      #[cfg(not(feature = "fips"))]
          {
              DEFAULT_KX_GROUPS.to_vec()
          }
  - id: aws-groups
    url: https://raw.githubusercontent.com/rustls/rustls/b2228364e2f5165f81be82d9d1e8f871a22cf190/rustls/src/crypto/aws_lc_rs/mod.rs
    title: rustls 0.23.49 src/crypto/aws_lc_rs/mod.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      pub static DEFAULT_KX_GROUPS: &[&dyn SupportedKxGroup] = &[
          kx_group::X25519MLKEM768,
          kx_group::SECP384R1,
          kx_group::X25519,
          kx_group::SECP256R1,
      ];
  - id: rustls-selector
    url: https://raw.githubusercontent.com/rustls/rustls/b2228364e2f5165f81be82d9d1e8f871a22cf190/rustls/src/client/builder.rs
    title: rustls 0.23.49 src/client/builder.rs
    published: null
    accessed: 2026-12-29
    quote: "kx_selector: &PostQuantumAndClassical,"
  - id: rustls-shares
    url: https://raw.githubusercontent.com/rustls/rustls/b2228364e2f5165f81be82d9d1e8f871a22cf190/rustls/src/client/client_conn.rs
    title: rustls 0.23.49 src/client/client_conn.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      /// A [`KeyShareSelector`] that sends a post-quantum and a classical key share.
      ///
      /// If there is a `hint`, only that group is selected.  Otherwise, this selects the most
      /// preferred group for which [`NamedGroup::post_quantum_secure()`] is true, and the most
      /// preferred group for which it is false.
      ///
      /// This is the default.
  - id: tokio-dependency
    url: https://raw.githubusercontent.com/rustls/tokio-rustls/8aebb7c9556ea8024c1b974b84a4a6f2e306889a/Cargo.toml
    title: tokio-rustls 0.26.6 Cargo.toml
    published: null
    accessed: 2026-12-29
    quote: rustls = { version = "0.23.27", default-features = false, features = ["std"] }
  - id: tokio-aws
    url: https://raw.githubusercontent.com/rustls/tokio-rustls/8aebb7c9556ea8024c1b974b84a4a6f2e306889a/Cargo.toml
    title: tokio-rustls 0.26.6 Cargo.toml
    published: null
    accessed: 2026-12-29
    quote: |-
      aws_lc_rs = ["rustls/aws_lc_rs"]
      aws-lc-rs = ["aws_lc_rs"] # Alias because Cargo features commonly use `-`
scopes:
  - id: tls
    label: Reqwest outbound HTTPS
    operation: tls
    plane: data
    applies_when: Reqwest 0.13.5 sends HTTPS requests on a native target. The client can use the default backend or select one explicitly.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - registry-1
      - registry-2
      - req-default
      - req-verifier
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        note: The default features select Rustls. With native-tls also enabled and HTTP/3 disabled, the default builder selects native-tls. Calling tls_backend_rustls selects Rustls explicitly. That path uses the process provider first, then AWS-LC if enabled. A rustls-no-provider build without the AWS-LC feature needs an installed provider.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - reqwest-features
          - req-default
          - req-backend
          - req-installed
          - req-aws-provider
          - req-start
          - req-force
          - req-custom
          - req-aws
          - req-builder
          - req-rustls
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: reqwest-tls
        target: crates/rustls
        version_constraint: ^0.23.4 (optional)
        applies_when: Reqwest selects the Rustls backend, including the default build without native-tls. The process may supply its own provider.
        feature: Default Rustls TLS path
        source_refs:
          - registry-1
          - req-default
          - req-backend
          - req-installed
          - req-aws-provider
        selection: selected
        evaluation:
          status: unresolved
          note: Check the resolved Rustls release and process provider. The declared Rustls range permits versions with different defaults.
      - id: requirement-2
        role: client
        capability: key_exchange
        group: reqwest-tls
        target: crates/native-tls
        version_constraint: ^0.2.16 (optional)
        applies_when: The client selects native-tls explicitly or enables native-tls without HTTP/3 and keeps the default builder.
        feature: Alternate native TLS path
        source_refs:
          - registry-2
          - req-backend
        selection: eligible
        evaluation:
          status: unresolved
          note: The 0.13.5 registry record declares this package. Check the installed version and selected configuration for the named operation.
  - id: aws-lc-client
    label: Default HTTPS client with Rustls 0.23.49
    operation: tls
    plane: data
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - req-default
      - req-backend
      - req-installed
      - req-builder
      - req-aws-provider
      - req-chain
      - req-connect
      - req-connector
      - req-tls
      - req-aws
      - hyper-tokio
      - hyper-connect
      - tokio-config
    applies_when: A native Reqwest 0.13.5 client uses only the default features for direct HTTPS over TCP and TLS 1.3. It uses hyper-rustls 0.27.11, tokio-rustls 0.26.6 and Rustls 0.23.49 with the stock non-FIPS AWS-LC provider, no process override and no custom TLS configuration.
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        since_version: null
        algorithm: X25519MLKEM768
        basis: primary
        note: Without a previous group hint, the stock Rustls 0.23.49 client offers X25519MLKEM768 and P-384 key shares. A hint can narrow the offer to one group. The server selects the exchange.
        source_refs:
          - req-default
          - req-backend
          - req-installed
          - req-builder
          - req-aws-provider
          - req-chain
          - req-connect
          - req-connector
          - req-tls
          - req-aws
          - hyper-tokio
          - hyper-connect
          - tokio-config
          - aws-provider
          - aws-normal
          - aws-groups
          - rustls-selector
          - rustls-shares
    dependency_review:
      key_exchange:
        status: complete
        note: The selected TLS connector and Rustls provider use the versions named in this scope.
        source_refs:
          - req-default
          - req-backend
          - req-installed
          - req-builder
          - req-aws-provider
          - req-chain
          - req-connect
          - req-connector
          - req-tls
          - req-aws
          - hyper-tokio
          - hyper-connect
          - tokio-config
          - tokio-dependency
          - tokio-aws
          - aws-provider
          - aws-normal
          - aws-groups
      signatures: unreviewed
    requirements:
      - id: hyper-rustls-kex
        role: client
        capability: key_exchange
        target: crates/hyper-rustls
        group: hyper-rustls
        version_constraint: =0.27.11
        applies_when: A native Reqwest 0.13.5 client uses only the default features for direct HTTPS over TCP and TLS 1.3. It uses hyper-rustls 0.27.11, tokio-rustls 0.26.6 and Rustls 0.23.49 with the stock non-FIPS AWS-LC provider, no process override and no custom TLS configuration.
        feature: TLS 1.3 key exchange
        source_refs:
          - req-default
          - req-backend
          - req-installed
          - req-builder
          - req-aws-provider
          - req-chain
          - req-connect
          - req-connector
          - req-tls
          - req-aws
          - hyper-tokio
          - hyper-connect
          - tokio-config
        selection: selected
        evaluation:
          status: met
          bound_version: 0.27.11
          source_refs:
            - req-default
            - req-backend
            - req-installed
            - req-builder
            - req-aws-provider
            - req-chain
            - req-connect
            - req-connector
            - req-tls
            - req-aws
            - hyper-tokio
            - hyper-connect
            - tokio-config
            - aws-provider
            - aws-normal
            - aws-groups
            - rustls-selector
            - rustls-shares
          note: Reqwest passes its configured Rustls client to hyper-rustls 0.27.11, which connects through tokio-rustls.
      - id: rustls-kex
        role: client
        capability: key_exchange
        target: crates/rustls
        group: rustls
        version_constraint: =0.23.49
        applies_when: A native Reqwest 0.13.5 client uses only the default features for direct HTTPS over TCP and TLS 1.3. It uses hyper-rustls 0.27.11, tokio-rustls 0.26.6 and Rustls 0.23.49 with the stock non-FIPS AWS-LC provider, no process override and no custom TLS configuration.
        feature: TLS 1.3 key exchange
        source_refs:
          - req-default
          - req-backend
          - req-installed
          - req-builder
          - req-aws-provider
          - req-chain
          - req-connect
          - req-connector
          - req-tls
          - req-aws
          - hyper-tokio
          - hyper-connect
          - tokio-config
        selection: selected
        evaluation:
          status: met
          bound_version: 0.23.49
          source_refs:
            - req-default
            - req-backend
            - req-installed
            - req-builder
            - req-aws-provider
            - req-chain
            - req-connect
            - req-connector
            - req-tls
            - req-aws
            - hyper-tokio
            - hyper-connect
            - tokio-config
            - aws-provider
            - aws-normal
            - aws-groups
            - rustls-selector
            - rustls-shares
          note: Without a previous group hint, the stock Rustls 0.23.49 client offers X25519MLKEM768 and P-384 key shares. A hint can narrow the offer to one group. The server selects the exchange.
      - id: tokio-rustls-kex
        role: client
        capability: key_exchange
        target: crates/tokio-rustls
        group: tokio-rustls
        version_constraint: =0.26.6
        applies_when: A native Reqwest 0.13.5 client uses only the default features for direct HTTPS over TCP and TLS 1.3. It uses hyper-rustls 0.27.11, tokio-rustls 0.26.6 and Rustls 0.23.49 with the stock non-FIPS AWS-LC provider, no process override and no custom TLS configuration.
        feature: TLS 1.3 key exchange
        source_refs:
          - req-default
          - req-backend
          - req-installed
          - req-builder
          - req-aws-provider
          - req-chain
          - req-connect
          - req-connector
          - req-tls
          - req-aws
          - hyper-tokio
          - hyper-connect
          - tokio-config
          - tokio-dependency
          - tokio-aws
        selection: selected
        evaluation:
          status: met
          bound_version: 0.26.6
          source_refs:
            - req-default
            - req-backend
            - req-installed
            - req-builder
            - req-aws-provider
            - req-chain
            - req-connect
            - req-connector
            - req-tls
            - req-aws
            - hyper-tokio
            - hyper-connect
            - tokio-config
            - tokio-dependency
            - tokio-aws
            - aws-provider
            - aws-normal
            - aws-groups
            - rustls-selector
            - rustls-shares
          note: The selected tokio-rustls 0.26.6 connector uses the same Rustls 0.23.49 configuration for this TLS connection.
dependencies:
  - target: crates/base64
    constraint: ^0.23
    usage: runtime
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/brotli
    constraint: ^8
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: build
  - target: crates/bytes
    constraint: ^1.2
    usage: runtime
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/cookie
    constraint: ^0.18.0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/cookie_store
    constraint: ^0.22.0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/doc-comment
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: build
  - target: crates/encoding_rs
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/env_logger
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: build
  - target: crates/flate2
    constraint: ^1.0.13
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: build
  - target: crates/futures-channel
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/futures-core
    constraint: ^0.3.28
    usage: runtime
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/futures-util
    constraint: ^0.3.28
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: build
  - target: crates/futures-util
    constraint: ^0.3.28
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/h2
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/h3
    constraint: ^0.0.8
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/h3-quinn
    constraint: ^0.0.10
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/hickory-resolver
    constraint: ^0.26
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/http
    constraint: ^1.1
    usage: runtime
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/http-body
    constraint: ^1
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/http-body-util
    constraint: ^0.1.2
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/hyper
    constraint: ^1.1
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/hyper
    constraint: ^1.1.0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: build
  - target: crates/hyper-rustls
    constraint: ^0.27.0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/hyper-tls
    constraint: ^0.6
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/hyper-util
    constraint: ^0.1.12
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: both
  - target: crates/js-sys
    constraint: ^0.3.77
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/libc
    constraint: ^0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: build
  - target: crates/log
    constraint: ^0.4.17
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/mime
    constraint: ^0.3.16
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/mime_guess
    constraint: ^2.0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/native-tls
    constraint: ^0.2.16
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/num_cpus
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: build
  - target: crates/once_cell
    constraint: ^1.18
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/percent-encoding
    constraint: ^2.3
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/pin-project-lite
    constraint: ^0.2.11
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/quinn
    constraint: ^0.11.1
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/rustls
    constraint: ^0.23.4
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/rustls-pki-types
    constraint: ^1.9.0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/rustls-platform-verifier
    constraint: ">=0.6.0, <0.8.0"
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: build
  - target: crates/serde
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/serde_json
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/serde_urlencoded
    constraint: ^0.7.1
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/sync_wrapper
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/tokio
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: both
  - target: crates/tokio-native-tls
    constraint: ^0.3.0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/tokio-rustls
    constraint: ^0.26
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/tokio-util
    constraint: ^0.7.9
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/tower
    constraint: ^0.5.2
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: build
  - target: crates/tower
    constraint: ^0.5.2
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/tower-http
    constraint: ^0.6.8
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/tower-service
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/url
    constraint: ^2.4
    usage: runtime
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/wasm-bindgen
    constraint: ^0.2.89
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: both
  - target: crates/wasm-bindgen-futures
    constraint: ^0.4.18
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/wasm-bindgen-test
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: build
  - target: crates/wasm-streams
    constraint: ^0.5
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/web-sys
    constraint: ^0.3.28
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/zstd
    constraint: ^0.13
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: build
---

Reqwest 0.13.5 defaults to Rustls on native targets. An installed Rustls provider takes precedence over the AWS-LC fallback. Cargo features and the client builder can change the TLS backend.
