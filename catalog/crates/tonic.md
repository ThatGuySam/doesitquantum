---
schema_version: 3
description: Tonic implements gRPC over HTTP/2 in Rust.
description_source: https://crates.io/api/v1/crates/tonic
latest_known_version: 0.14.11
latest_known_version_source: https://index.crates.io/to/ni/tonic
latest_known_version_checked: 2026-12-16
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: crates/tonic
id: "tonic"
name: "tonic"
kind: "package"
ecosystem: "crates"
vendor: "grpc"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  requires:
    - flag
  status: pq-opt-in
  since_version: null
  algorithm: X25519MLKEM768
  note: Enable tls-aws-lc and configure TLS. Without an installed process provider, Tonic chooses ring if tls-ring is also enabled. With stock AWS-LC active in Rustls 0.23.49, the TLS 1.3 client offers the hybrid without a prior group hint. The server prefers it when the client offers it.
  sources:
    - url: https://github.com/rustls/rustls/releases/tag/v/0.23.48
      title: Rustls 0.23.48 release notes
      published: 2026-12-03
      accessed: 2026-12-03
      quote: The aws-lc-rs provider now prefers X25519MLKEM768 key exchange regardless of crate features.
    - id: tonic-default
      url: https://raw.githubusercontent.com/grpc/grpc-rust/d993440cf0f035a86931e6f7dfaae35fbfe2eaa3/tonic/Cargo.toml
      title: tonic 0.14.11 Cargo.toml
      published: null
      accessed: 2026-12-29
      quote: default = ["router", "transport", "codegen"]
    - id: tonic-tls
      url: https://raw.githubusercontent.com/grpc/grpc-rust/d993440cf0f035a86931e6f7dfaae35fbfe2eaa3/tonic/Cargo.toml
      title: tonic 0.14.11 Cargo.toml
      published: null
      accessed: 2026-12-29
      quote: |-
        tls-ring = ["_tls-any", "tokio-rustls/ring"]
        tls-aws-lc = ["_tls-any", "tokio-rustls/aws-lc-rs"]
    - id: tonic-choice
      url: https://raw.githubusercontent.com/grpc/grpc-rust/d993440cf0f035a86931e6f7dfaae35fbfe2eaa3/tonic/src/transport/service/tls.rs
      title: tonic 0.14.11 src/transport/service/tls.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        /// Returns the [`CryptoProvider`] to build TLS configs with: the process-default
        /// provider if one is installed, otherwise the one selected by the `tls-ring` or
        /// `tls-aws-lc` feature (`tls-ring` if both are enabled).
    - id: tonic-aws
      url: https://raw.githubusercontent.com/grpc/grpc-rust/d993440cf0f035a86931e6f7dfaae35fbfe2eaa3/tonic/src/transport/service/tls.rs
      title: tonic 0.14.11 src/transport/service/tls.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        #[cfg(feature = "tls-aws-lc")]
                None => Some(Arc::new(
                    tokio_rustls::rustls::crypto::aws_lc_rs::default_provider(),
                )),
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
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The server supplies a certificate chain and key. A client identity is optional. Check the configured credentials, verifier and peer support separately from key exchange.
  sources:
    - id: tonic-server-id
      url: https://raw.githubusercontent.com/grpc/grpc-rust/d993440cf0f035a86931e6f7dfaae35fbfe2eaa3/tonic/src/transport/server/service/tls.rs
      title: tonic 0.14.11 src/transport/server/service/tls.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        let (cert, key) = convert_identity_to_pki_types(identity)?;
                let mut config = builder.with_single_cert(cert, key)?;
    - id: tonic-client-id
      url: https://raw.githubusercontent.com/grpc/grpc-rust/d993440cf0f035a86931e6f7dfaae35fbfe2eaa3/tonic/src/transport/channel/service/tls.rs
      title: tonic 0.14.11 src/transport/channel/service/tls.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        let mut config = match identity {
                    Some(identity) => {
                        let (client_cert, client_key) = convert_identity_to_pki_types(&identity)?;
                        builder.with_client_auth_cert(client_cert, client_key)?
                    }
                    None => builder.with_no_client_auth(),
                };
summary: Tonic 0.14.11 makes TLS optional. An installed Rustls provider takes precedence. Otherwise tls-ring wins when both provider features are enabled. The hybrid preference applies when AWS-LC is active.
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/rustls/rustls/releases/tag/v/0.23.48
    title: Rustls 0.23.48 release notes
    published: 2026-12-03
    accessed: 2026-12-03
    quote: The aws-lc-rs provider now prefers X25519MLKEM768 key exchange regardless of crate features.
    id: key-exchange-2
  - id: tonic-client
    url: https://raw.githubusercontent.com/grpc/grpc-rust/d993440cf0f035a86931e6f7dfaae35fbfe2eaa3/tonic/src/transport/channel/service/tls.rs
    title: tonic 0.14.11 src/transport/channel/service/tls.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      let builder = match crypto_provider() {
                  Some(provider) => ClientConfig::builder_with_provider(provider)
                      .with_safe_default_protocol_versions()
  - id: tonic-server
    url: https://raw.githubusercontent.com/grpc/grpc-rust/d993440cf0f035a86931e6f7dfaae35fbfe2eaa3/tonic/src/transport/server/service/tls.rs
    title: tonic 0.14.11 src/transport/server/service/tls.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      let builder = match crypto_provider() {
                  Some(provider) => ServerConfig::builder_with_provider(provider)
                      .with_safe_default_protocol_versions()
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
  - id: rustls-overlap
    url: https://raw.githubusercontent.com/rustls/rustls/b2228364e2f5165f81be82d9d1e8f871a22cf190/rustls/src/server/hs.rs
    title: rustls 0.23.49 src/server/hs.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      for offered_group in client_groups {
                  let supported = self
                      .config
                      .provider
                      .kx_groups
                      .iter()
                      .find(|&&skxg| {
                          skxg.usable_for_version(selected_version) && skxg.name() == *offered_group
                      });
  - id: rustls-priority
    url: https://raw.githubusercontent.com/rustls/rustls/b2228364e2f5165f81be82d9d1e8f871a22cf190/rustls/src/server/hs.rs
    title: rustls 0.23.49 src/server/hs.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      match preferred_group {
                      // Higher `rank()` means worse, so overwrite if `preferred` > current `skxg`
                      Some(preferred) if preferred.name().rank() > skxg.name().rank() => {
                          preferred_group = Some(skxg)
                      }
  - id: rustls-rank
    url: https://raw.githubusercontent.com/rustls/rustls/b2228364e2f5165f81be82d9d1e8f871a22cf190/rustls/src/msgs/enums.rs
    title: rustls 0.23.49 src/msgs/enums.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      match self {
                  // Groups that include a post-quantum key exchange component are ranked lowest.
                  MLKEM512 | MLKEM768 | MLKEM1024 | secp256r1MLKEM768 | X25519MLKEM768
                  | secp384r1MLKEM1024 => 0,
                  // Next, rank groups that don't include weakened elliptic curves.
                  secp384r1 | secp521r1 | X448 => 1,
  - id: tonic-index
    url: https://index.crates.io/to/ni/tonic
    title: tonic 0.14.11 registry declaration
    quote: '{"name":"tokio-rustls","req":"^0.26.1","features":["logging","tls12"],"optional":true,"default_features":false,"target":null,"kind":"normal"}'
    published: 2026-12-16
    accessed: 2026-12-29
  - id: tonic-trust
    url: https://raw.githubusercontent.com/grpc/grpc-rust/d993440cf0f035a86931e6f7dfaae35fbfe2eaa3/tonic/src/transport/channel/service/tls.rs
    title: tonic 0.14.11 src/transport/channel/service/tls.rs
    published: null
    accessed: 2026-12-29
    quote: builder.with_root_certificates(roots)
  - id: tonic-connect
    url: https://raw.githubusercontent.com/grpc/grpc-rust/d993440cf0f035a86931e6f7dfaae35fbfe2eaa3/tonic/src/transport/channel/service/tls.rs
    title: tonic 0.14.11 src/transport/channel/service/tls.rs
    published: null
    accessed: 2026-12-29
    quote: RustlsConnector::from(self.config.clone()).connect(self.domain.as_ref().to_owned(), io);
  - id: tonic-accept
    url: https://raw.githubusercontent.com/grpc/grpc-rust/d993440cf0f035a86931e6f7dfaae35fbfe2eaa3/tonic/src/transport/server/service/tls.rs
    title: tonic 0.14.11 src/transport/server/service/tls.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      let acceptor = RustlsAcceptor::from(self.inner.clone());
              let accept_fut = acceptor.accept(io);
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
    label: Tonic TLS with AWS-LC
    operation: tls
    plane: data
    applies_when: Tonic 0.14.11 uses TLS 1.3 with tls-aws-lc and the stock non-FIPS AWS-LC provider in Rustls 0.23.49. With no process override, tls-ring must be off.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - tonic-client
      - tonic-server
      - tonic-choice
      - tonic-connect
      - tonic-accept
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: Without a previous group hint, the stock Rustls 0.23.49 client offers X25519MLKEM768 and P-384 key shares. A hint can narrow the offer to one group. The server selects the exchange.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - tonic-tls
          - tonic-choice
          - tonic-aws
          - aws-provider
          - aws-normal
          - aws-groups
          - tonic-client
          - rustls-selector
          - rustls-shares
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: With tls-aws-lc active as scoped, Rustls 0.23.49 ranks X25519MLKEM768 ahead of the classical groups in the stock AWS-LC list. The client must offer a compatible group.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - tonic-tls
          - tonic-choice
          - tonic-aws
          - aws-provider
          - aws-normal
          - aws-groups
          - tonic-server
          - rustls-overlap
          - rustls-priority
          - rustls-rank
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: tokio-rustls
        target: crates/tokio-rustls
        version_constraint: ^0.26.1 (optional)
        applies_when: Tonic 0.14.11 uses TLS 1.3 with tls-aws-lc and the stock non-FIPS AWS-LC provider in Rustls 0.23.49. With no process override, tls-ring must be off.
        feature: Optional TLS integration
        source_refs:
          - tonic-index
          - tonic-tls
          - tonic-choice
          - tonic-client
          - tonic-connect
          - tokio-dependency
          - tokio-aws
        selection: eligible
        evaluation:
          status: unresolved
          note: Tonic allows a range of tokio-rustls releases. Verify the installed connector, Rustls version and effective process provider for this operation.
      - id: server-connector
        role: server
        capability: key_exchange
        group: tokio-rustls
        target: crates/tokio-rustls
        version_constraint: ^0.26.1 (optional)
        applies_when: Tonic 0.14.11 uses TLS 1.3 with tls-aws-lc and the stock non-FIPS AWS-LC provider in Rustls 0.23.49. With no process override, tls-ring must be off.
        feature: Optional TLS integration
        source_refs:
          - tonic-index
          - tonic-tls
          - tonic-choice
          - tonic-server
          - tonic-accept
          - tokio-dependency
          - tokio-aws
        selection: eligible
        evaluation:
          status: unresolved
          note: Tonic allows a range of tokio-rustls releases. Verify the installed connector, Rustls version and effective process provider for this operation.
dependencies:
  - target: crates/async-trait
    constraint: ^0.1.85
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/axum
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/base64
    constraint: ^0.22
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/bencher
    constraint: ^0.1.5
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: build
  - target: crates/bytes
    constraint: ^1.11.1
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/flate2
    constraint: ^1.1.3
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/h2
    constraint: ^0.4.16
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/http
    constraint: ^1.1.0
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/http-body
    constraint: ^1.0.1
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/http-body-util
    constraint: ^0.1.2
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/hyper
    constraint: ^1.13.1
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/hyper-timeout
    constraint: ^0.5
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/hyper-util
    constraint: ^0.1.12
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/percent-encoding
    constraint: ^2.3.2
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/pin-project
    constraint: ^1.1.13
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/quickcheck
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: build
  - target: crates/quickcheck_macros
    constraint: ^1.1.0
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: build
  - target: crates/rustls-native-certs
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/socket2
    constraint: ^0.6.1
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/static_assertions
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: build
  - target: crates/sync_wrapper
    constraint: ^1.0.2
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/tokio
    constraint: ^1.48.0
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: both
  - target: crates/tokio-rustls
    constraint: ^0.26.1
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/tokio-stream
    constraint: ^0.1.18
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/tokio-util
    constraint: ^0.7.9
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/tower
    constraint: ^0.5.2
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: both
  - target: crates/tower-layer
    constraint: ^0.3.3
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/tower-service
    constraint: ^0.3.3
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/tracing
    constraint: ^0.1.44
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/webpki-roots
    constraint: ^1.0.10
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/zstd
    constraint: ^0.14.3
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
---

Tonic 0.14.11 makes TLS optional. An installed Rustls provider takes precedence. Otherwise tls-ring wins when both provider features are enabled. The hybrid preference applies when AWS-LC is active.
