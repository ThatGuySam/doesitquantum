---
schema_version: 3
description: Rustls+hyper integration for pure rust HTTPS.
description_source: https://crates.io/api/v1/crates/hyper-rustls
latest_known_version: 0.27.11
latest_known_version_source: https://index.crates.io/hy/pe/hyper-rustls
latest_known_version_checked: 2026-12-16
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: crates/hyper-rustls
id: "hyper-rustls"
name: "hyper-rustls"
kind: "package"
ecosystem: "crates"
vendor: "rustls"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: needs-info
  since_version: null
  algorithm: null
  note: The deprecated with_native_roots shortcut uses the Rustls default provider. In Rustls 0.23.49, an installed process provider wins. With no installed provider, enabling both ring and AWS-LC makes automatic selection ambiguous. The explicit builder accepts a chosen provider.
  sources:
    - url: https://github.com/rustls/rustls/releases/tag/v/0.23.48
      title: Rustls 0.23.48 release notes
      published: null
      accessed: 2026-12-03
      quote: The aws-lc-rs provider now prefers X25519MLKEM768 key exchange regardless of crate features.
    - id: hyper-default
      url: https://raw.githubusercontent.com/rustls/hyper-rustls/4f08d9279c903c94625db5b66ea9e82eb4df0c62/Cargo.toml
      title: hyper-rustls 0.27.11 Cargo.toml
      published: null
      accessed: 2026-12-29
      quote: |-
        default = ["native-tokio", "http1", "tls12", "logging", "aws-lc-rs"]
        aws-lc-rs = ["rustls/aws_lc_rs"]
    - id: hyper-native
      url: https://raw.githubusercontent.com/rustls/hyper-rustls/4f08d9279c903c94625db5b66ea9e82eb4df0c62/src/connector/builder.rs
      title: hyper-rustls 0.27.11 src/connector/builder.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        #[deprecated(
                since = "0.27.11",
                note = "Use `with_provider_and_native_roots()` instead"
            )]
            pub fn with_native_roots(self) -> std::io::Result<ConnectorBuilder<WantsSchemes>> {
                #[expect(deprecated)]
                Ok(self.with_tls_config(
                    ClientConfig::builder()
                        .with_native_roots()?
                        .with_no_client_auth(),
    - id: hyper-explicit
      url: https://raw.githubusercontent.com/rustls/hyper-rustls/4f08d9279c903c94625db5b66ea9e82eb4df0c62/src/connector/builder.rs
      title: hyper-rustls 0.27.11 src/connector/builder.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        pub fn with_provider_and_native_roots(
                self,
                provider: impl Into<Arc<CryptoProvider>>,
            ) -> std::io::Result<ConnectorBuilder<WantsSchemes>> {
                Ok(self.with_tls_config(
                    ClientConfig::builder_with_provider(provider.into())
                        .with_safe_default_protocol_versions()
                        .map_err(std::io::Error::other)?
                        .with_native_roots()?
                        .with_no_client_auth(),
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The native-roots builder uses the selected provider and disables client certificate authentication. Server signature verification still depends on the selected configuration and server credentials.
  sources:
    - id: hyper-config
      url: https://raw.githubusercontent.com/rustls/hyper-rustls/4f08d9279c903c94625db5b66ea9e82eb4df0c62/src/connector/builder.rs
      title: hyper-rustls 0.27.11 src/connector/builder.rs
      published: null
      accessed: 2026-12-29
      quote: "pub fn with_tls_config(self, config: ClientConfig) -> ConnectorBuilder<WantsSchemes> {"
    - url: https://raw.githubusercontent.com/rustls/hyper-rustls/4f08d9279c903c94625db5b66ea9e82eb4df0c62/src/connector/builder.rs
      title: hyper-rustls 0.27.11 src/connector/builder.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        pub fn with_provider_and_native_roots(
                self,
                provider: impl Into<Arc<CryptoProvider>>,
            ) -> std::io::Result<ConnectorBuilder<WantsSchemes>> {
                Ok(self.with_tls_config(
                    ClientConfig::builder_with_provider(provider.into())
                        .with_safe_default_protocol_versions()
                        .map_err(std::io::Error::other)?
                        .with_native_roots()?
                        .with_no_client_auth(),
summary: hyper-rustls 0.27.11 enables AWS-LC by default. The connector can take a provider or a complete Rustls configuration. Check the selected provider and resolved Rustls release.
last_verified: "2026-12-27"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/rustls/rustls/releases/tag/v/0.23.48
    title: Rustls 0.23.48 release notes
    published: null
    accessed: 2026-12-03
    quote: The aws-lc-rs provider now prefers X25519MLKEM768 key exchange regardless of crate features.
    id: key-exchange-2
  - id: hyper-rustls-connector
    url: https://docs.rs/hyper-rustls/0.27.11/hyper_rustls/
    title: hyper-rustls HTTPS connector
    quote: A pure-Rust HTTPS connector for hyper, based on Rustls.
    published: null
    accessed: 2026-12-27
  - id: registry-2
    url: https://index.crates.io/hy/pe/hyper-rustls
    title: hyper-rustls 0.27.11 registry dependency declaration
    quote: '"name":"rustls","req":"^0.23"'
    published: null
    accessed: 2026-12-27
  - id: registry-3
    url: https://index.crates.io/hy/pe/hyper-rustls
    title: hyper-rustls 0.27.11 registry dependency declaration
    quote: '"name":"tokio-rustls","req":"^0.26"'
    published: null
    accessed: 2026-12-27
  - id: hyper-range
    url: https://raw.githubusercontent.com/rustls/hyper-rustls/4f08d9279c903c94625db5b66ea9e82eb4df0c62/Cargo.toml
    title: hyper-rustls 0.27.11 Cargo.toml
    published: null
    accessed: 2026-12-29
    quote: |-
      rustls = { version = "0.23", default-features = false }
      tokio = "1.0"
      tokio-rustls = { version = "0.26", default-features = false }
  - id: rustls-default
    url: https://raw.githubusercontent.com/rustls/rustls/b2228364e2f5165f81be82d9d1e8f871a22cf190/rustls/src/client/client_conn.rs
    title: rustls 0.23.49 src/client/client_conn.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      Self::builder_with_provider(
                  CryptoProvider::get_default_or_install_from_crate_features().clone(),
  - id: rustls-installed
    url: https://raw.githubusercontent.com/rustls/rustls/b2228364e2f5165f81be82d9d1e8f871a22cf190/rustls/src/crypto/mod.rs
    title: rustls 0.23.49 src/crypto/mod.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      pub(crate) fn get_default_or_install_from_crate_features() -> &'static Arc<Self> {
              if let Some(provider) = Self::get_default() {
                  return provider;
              }
  - id: rustls-choice
    url: https://raw.githubusercontent.com/rustls/rustls/b2228364e2f5165f81be82d9d1e8f871a22cf190/rustls/src/crypto/mod.rs
    title: rustls 0.23.49 src/crypto/mod.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      /// Returns a provider named unambiguously by rustls crate features.
          ///
          /// This function returns `None` if the crate features are ambiguous (ie, specify two
          /// providers), or specify no providers, or the feature `custom-provider` is activated.
  - id: rustls-aws
    url: https://raw.githubusercontent.com/rustls/rustls/b2228364e2f5165f81be82d9d1e8f871a22cf190/rustls/src/crypto/mod.rs
    title: rustls 0.23.49 src/crypto/mod.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      #[cfg(all(
                  feature = "aws_lc_rs",
                  not(feature = "ring"),
                  not(feature = "custom-provider")
              ))]
              {
                  return Some(aws_lc_rs::default_provider());
              }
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
    label: hyper Rustls outbound HTTPS
    operation: tls
    plane: data
    applies_when: The Hyper client uses hyper-rustls 0.27.11 for HTTPS.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-2
      - hyper-rustls-connector
      - registry-2
      - registry-3
      - hyper-default
      - hyper-config
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        note: The deprecated with_native_roots shortcut uses the Rustls default provider. In Rustls 0.23.49, an installed process provider wins. With no installed provider, enabling both ring and AWS-LC makes automatic selection ambiguous. The explicit builder accepts a chosen provider.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-2
          - hyper-default
          - hyper-native
          - hyper-explicit
          - hyper-range
          - rustls-default
          - rustls-installed
          - rustls-choice
          - rustls-aws
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: rustls
        target: crates/rustls
        version_constraint: ^0.23
        applies_when: The connector uses the resolved Rustls version and selected provider to negotiate TLS.
        feature: Rustls TLS engine
        source_refs:
          - registry-2
          - hyper-rustls-connector
          - hyper-default
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.27.11 registry record declares this package. Check the installed version and selected configuration for the named operation.
      - id: requirement-2
        role: client
        capability: key_exchange
        group: tokio-rustls
        target: crates/tokio-rustls
        version_constraint: ^0.26
        applies_when: The asynchronous connector uses tokio-rustls for the TLS session.
        feature: Tokio TLS connector
        source_refs:
          - registry-3
          - hyper-rustls-connector
          - hyper-default
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.27.11 registry record declares this package. Check the installed version and selected configuration for the named operation.
  - id: aws-lc-client
    label: Explicit AWS-LC provider and native roots
    operation: tls
    plane: data
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - hyper-default
      - hyper-explicit
      - hyper-range
      - hyper-tokio
      - hyper-connect
      - tokio-config
    applies_when: The hyper-rustls 0.27.11 HTTPS connector calls with_provider_and_native_roots with the stock non-FIPS AWS-LC provider. It uses TLS 1.3 through tokio-rustls 0.26.6 and Rustls 0.23.49.
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        since_version: null
        algorithm: X25519MLKEM768
        basis: primary
        note: Without a previous group hint, the stock Rustls 0.23.49 client offers X25519MLKEM768 and P-384 key shares. A hint can narrow the offer to one group. The server selects the exchange.
        source_refs:
          - hyper-default
          - hyper-explicit
          - hyper-range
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
          - hyper-default
          - hyper-explicit
          - hyper-range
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
      - id: rustls-kex
        role: client
        capability: key_exchange
        target: crates/rustls
        group: rustls
        version_constraint: =0.23.49
        applies_when: The hyper-rustls 0.27.11 HTTPS connector calls with_provider_and_native_roots with the stock non-FIPS AWS-LC provider. It uses TLS 1.3 through tokio-rustls 0.26.6 and Rustls 0.23.49.
        feature: TLS 1.3 key exchange
        source_refs:
          - hyper-default
          - hyper-explicit
          - hyper-range
          - hyper-tokio
          - hyper-connect
          - tokio-config
        selection: selected
        evaluation:
          status: setup
          bound_version: 0.23.49
          source_refs:
            - hyper-default
            - hyper-explicit
            - hyper-range
            - hyper-tokio
            - hyper-connect
            - tokio-config
            - aws-provider
            - aws-normal
            - aws-groups
            - rustls-selector
            - rustls-shares
          note: Pass the stock non-FIPS AWS-LC provider to with_provider_and_native_roots. Without a previous group hint, the stock Rustls 0.23.49 client offers X25519MLKEM768 and P-384 key shares. A hint can narrow the offer to one group. The server selects the exchange.
      - id: tokio-rustls-kex
        role: client
        capability: key_exchange
        target: crates/tokio-rustls
        group: tokio-rustls
        version_constraint: =0.26.6
        applies_when: The hyper-rustls 0.27.11 HTTPS connector calls with_provider_and_native_roots with the stock non-FIPS AWS-LC provider. It uses TLS 1.3 through tokio-rustls 0.26.6 and Rustls 0.23.49.
        feature: TLS 1.3 key exchange
        source_refs:
          - hyper-default
          - hyper-explicit
          - hyper-range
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
            - hyper-default
            - hyper-explicit
            - hyper-range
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
  - target: crates/cfg-if
    constraint: ^1
    usage: possible
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: build
  - target: crates/http
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: runtime
  - target: crates/http-body-util
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: build
  - target: crates/hyper
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: runtime
  - target: crates/hyper-util
    constraint: ^0.1
    usage: runtime
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: runtime
  - target: crates/hyper-util
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: build
  - target: crates/log
    constraint: ^0.4.4
    usage: possible
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: runtime
  - target: crates/rustls
    constraint: ^0.23
    usage: runtime
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: runtime
  - target: crates/rustls
    constraint: ^0.23
    usage: possible
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: build
  - target: crates/rustls-native-certs
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: runtime
  - target: crates/rustls-platform-verifier
    constraint: ^0.7
    usage: possible
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: runtime
  - target: crates/tokio
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: runtime
  - target: crates/tokio
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: build
  - target: crates/tokio-rustls
    constraint: ^0.26
    usage: runtime
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: runtime
  - target: crates/tower-service
    constraint: ^0.3
    usage: runtime
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: runtime
  - target: crates/webpki-roots
    constraint: ^1
    usage: possible
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: runtime
statement_hosts:
  - github.com/rustls
statements:
  - url: https://github.com/rustls/hyper-rustls/releases/tag/v/0.27.11
    title: hyper-rustls 0.27.11 deprecates implicit provider selection
    publisher: hyper-rustls
    kind: release-notes
    published: null
    accessed: 2026-12-19
    quote: "this release deprecates API that depends on implicit CryptoProvider selection, because the ring provider does not support post-quantum algorithms."
---

hyper-rustls 0.27.11 enables AWS-LC by default. The connector can take a provider or a complete Rustls configuration. Check the selected provider and resolved Rustls release.

hyper-rustls 0.27.11 deprecates APIs that rely on implicit provider selection because ring lacks post-quantum support.

## Official statements

- [hyper-rustls 0.27.11 deprecates implicit provider selection](<https://github.com/rustls/hyper-rustls/releases/tag/v/0.27.11>) · read 2026-12-19
