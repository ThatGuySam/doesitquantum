---
schema_version: 3
description: Mozilla's CA root certificates for use with webpki.
description_source: https://crates.io/api/v1/crates/webpki-roots
latest_known_version: 1.0.12
latest_known_version_source: https://crates.io/api/v1/crates/webpki-roots
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-29
applicability:
  value: applicable
  phase: build
  reason_code: dependency
  reason: Upstream development tests delegate CA report retrieval, certificate signing and validation to separate libraries.
aliases: []
registry: crates/webpki-roots
dependencies:
  - target: crates/aws-lc-rs
    constraint: ^1.15.2
    usage: possible
    source: https://index.crates.io/we/bp/webpki-roots
    basis: declared
    phase: build
    relationship: context
    scope: The code generation test uses the direct digest import to compare certificate fingerprints. Verification separately uses the webpki API.
  - target: crates/hex
    constraint: ^0.4.3
    usage: possible
    source: https://index.crates.io/we/bp/webpki-roots
    basis: declared
    phase: build
  - target: crates/percent-encoding
    constraint: ^2.3
    usage: possible
    source: https://index.crates.io/we/bp/webpki-roots
    basis: declared
    phase: build
  - target: crates/rcgen
    constraint: ^0.14.3
    usage: possible
    source: https://index.crates.io/we/bp/webpki-roots
    basis: declared
    phase: build
    scope: The name constraints test uses rcgen to sign its own test certificates.
  - target: crates/rustls
    constraint: ^0.23
    usage: possible
    source: https://index.crates.io/we/bp/webpki-roots
    basis: declared
    phase: build
    relationship: context
    scope: The library documentation shows how a caller can load the compiled anchors into a Rustls root store.
  - target: crates/rustls-pki-types
    constraint: ^1.8
    usage: runtime
    source: https://index.crates.io/we/bp/webpki-roots
    basis: declared
    phase: runtime
  - target: crates/rustls-webpki
    constraint: ^0.103
    usage: possible
    source: https://index.crates.io/we/bp/webpki-roots
    basis: declared
    phase: build
    scope: The verification test validates example certificates against test trust anchors using webpki’s AWS-LC algorithms.
  - target: crates/tokio
    constraint: ^1
    usage: possible
    source: https://index.crates.io/we/bp/webpki-roots
    basis: declared
    phase: build
    relationship: context
    scope: The workspace uses a Tokio test to run the root list freshness check.
  - target: crates/x509-parser
    constraint: ^0.18
    usage: possible
    source: https://index.crates.io/we/bp/webpki-roots
    basis: declared
    phase: build
  - target: crates/yasna
    constraint: ^0.6
    usage: possible
    source: https://index.crates.io/we/bp/webpki-roots
    basis: declared
    phase: build
id: "webpki-roots"
name: "webpki-roots"
kind: "package"
ecosystem: "crates"
vendor: "rustls"
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The workspace freshness test calls the CCADB helper, which uses Reqwest for HTTPS. The compiled anchors do not initiate a connection.
  sources:
    - url: https://crates.io/api/v1/crates/webpki-roots
      title: crates.io publisher metadata for webpki-roots
      published: null
      accessed: 2026-12-03
      quote: Mozilla's CA root certificates for use with webpki
    - url: https://docs.rs/crate/webpki-roots/1.0.12
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Mozilla's CA root certificates for use with webpki
    - url: https://raw.githubusercontent.com/rustls/webpki-roots/b5d2438fce188490ae60193c187a3b0b02f61d54/webpki-roots/Cargo.toml
      title: webpki-roots 1.0.12 Cargo.toml
      published: null
      accessed: 2026-12-29
      quote: |-
        [dev-dependencies]
        aws-lc-rs = { workspace = true }
        hex = { workspace = true }
        percent-encoding = { workspace = true }
        rcgen = { workspace = true }
        rustls = { workspace = true }
        tokio = { version = "1", features = ["macros", "rt-multi-thread"] }
        webpki = { workspace = true }
        webpki-ccadb = { path = "../webpki-ccadb" }
    - url: https://raw.githubusercontent.com/rustls/webpki-roots/b5d2438fce188490ae60193c187a3b0b02f61d54/webpki-roots/src/lib.rs
      title: webpki-roots 1.0.12 src/lib.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        //! A compiled-in copy of the root certificates trusted by Mozilla.
        //!
        //! To use this library with rustls 0.22:
        //!
        //! ```rust
        //! let root_store = rustls::RootCertStore {
        //!   roots: webpki_roots::TLS_SERVER_ROOTS.to_vec(),
        //! };
    - url: https://raw.githubusercontent.com/rustls/webpki-roots/b5d2438fce188490ae60193c187a3b0b02f61d54/webpki-roots/tests/codegen.rs
      title: webpki-roots 1.0.12 tests/codegen.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        #[tokio::test]
        async fn new_generated_code_is_fresh() {
            let tls_roots_map = fetch_ccadb_roots().await;
    - url: https://raw.githubusercontent.com/rustls/webpki-roots/b5d2438fce188490ae60193c187a3b0b02f61d54/webpki-ccadb/src/lib.rs
      title: webpki-roots 1.0.12 workspace CCADB helper
      published: null
      accessed: 2026-12-29
      quote: |-
        pub async fn fetch_ccadb_roots() -> BTreeMap<String, CertificateMetadata> {
            let client = build_client(DIGI_CERT_GLOBAL_ROOT_G2).expect("failed to build reqwest client");
            let ccadb_url =
                "https://ccadb.my.salesforce-sites.com/mozilla/IncludedCACertificateReportPEMCSV";
    - url: https://raw.githubusercontent.com/rustls/webpki-roots/b5d2438fce188490ae60193c187a3b0b02f61d54/webpki-ccadb/src/lib.rs
      title: webpki-roots 1.0.12 workspace CCADB helper
      published: null
      accessed: 2026-12-29
      quote: |-
        let req = client.get(ccadb_url).build().unwrap();
            let csv_data = client
                .execute(req)
                .await
    - url: https://raw.githubusercontent.com/rustls/webpki-roots/b5d2438fce188490ae60193c187a3b0b02f61d54/webpki-roots/tests/verify.rs
      title: webpki-roots 1.0.12 tests/verify.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        for permitted_ee in test_case.permitted_certs {
                    webpki::EndEntityCert::try_from(&permitted_ee)
                        .unwrap()
                        .verify_for_usage(
                            ALL_ALGORITHMS,
                            trust_anchors,
    - url: https://raw.githubusercontent.com/rustls/webpki-roots/b5d2438fce188490ae60193c187a3b0b02f61d54/webpki-roots/tests/verify.rs
      title: webpki-roots 1.0.12 tests/verify.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        fn rcgen_ee_for_name(name: String, issuer: &Issuer<'_, KeyPair>) -> CertificateDer<'static> {
            let mut ee = CertificateParams::new(vec![name.clone()]).unwrap();
            ee.distinguished_name.push(DnType::CommonName, name);
            ee.is_ca = IsCa::NoCa;
            let key_pair = KeyPair::generate().unwrap();
            ee.signed_by(&key_pair, issuer).unwrap().into()
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Development tests sign certificates with rcgen and verify them with webpki. The application using the root list selects its own verifier.
  sources:
    - url: https://crates.io/api/v1/crates/webpki-roots
      title: crates.io publisher metadata for webpki-roots
      published: null
      accessed: 2026-12-03
      quote: Mozilla's CA root certificates for use with webpki
    - url: https://docs.rs/crate/webpki-roots/1.0.12
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Mozilla's CA root certificates for use with webpki
    - url: https://raw.githubusercontent.com/rustls/webpki-roots/b5d2438fce188490ae60193c187a3b0b02f61d54/webpki-roots/Cargo.toml
      title: webpki-roots 1.0.12 Cargo.toml
      published: null
      accessed: 2026-12-29
      quote: |-
        [dev-dependencies]
        aws-lc-rs = { workspace = true }
        hex = { workspace = true }
        percent-encoding = { workspace = true }
        rcgen = { workspace = true }
        rustls = { workspace = true }
        tokio = { version = "1", features = ["macros", "rt-multi-thread"] }
        webpki = { workspace = true }
        webpki-ccadb = { path = "../webpki-ccadb" }
    - url: https://raw.githubusercontent.com/rustls/webpki-roots/b5d2438fce188490ae60193c187a3b0b02f61d54/webpki-roots/src/lib.rs
      title: webpki-roots 1.0.12 src/lib.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        //! A compiled-in copy of the root certificates trusted by Mozilla.
        //!
        //! To use this library with rustls 0.22:
        //!
        //! ```rust
        //! let root_store = rustls::RootCertStore {
        //!   roots: webpki_roots::TLS_SERVER_ROOTS.to_vec(),
        //! };
    - url: https://raw.githubusercontent.com/rustls/webpki-roots/b5d2438fce188490ae60193c187a3b0b02f61d54/webpki-roots/tests/codegen.rs
      title: webpki-roots 1.0.12 tests/codegen.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        #[tokio::test]
        async fn new_generated_code_is_fresh() {
            let tls_roots_map = fetch_ccadb_roots().await;
    - url: https://raw.githubusercontent.com/rustls/webpki-roots/b5d2438fce188490ae60193c187a3b0b02f61d54/webpki-ccadb/src/lib.rs
      title: webpki-roots 1.0.12 workspace CCADB helper
      published: null
      accessed: 2026-12-29
      quote: |-
        pub async fn fetch_ccadb_roots() -> BTreeMap<String, CertificateMetadata> {
            let client = build_client(DIGI_CERT_GLOBAL_ROOT_G2).expect("failed to build reqwest client");
            let ccadb_url =
                "https://ccadb.my.salesforce-sites.com/mozilla/IncludedCACertificateReportPEMCSV";
    - url: https://raw.githubusercontent.com/rustls/webpki-roots/b5d2438fce188490ae60193c187a3b0b02f61d54/webpki-ccadb/src/lib.rs
      title: webpki-roots 1.0.12 workspace CCADB helper
      published: null
      accessed: 2026-12-29
      quote: |-
        let req = client.get(ccadb_url).build().unwrap();
            let csv_data = client
                .execute(req)
                .await
    - url: https://raw.githubusercontent.com/rustls/webpki-roots/b5d2438fce188490ae60193c187a3b0b02f61d54/webpki-roots/tests/verify.rs
      title: webpki-roots 1.0.12 tests/verify.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        for permitted_ee in test_case.permitted_certs {
                    webpki::EndEntityCert::try_from(&permitted_ee)
                        .unwrap()
                        .verify_for_usage(
                            ALL_ALGORITHMS,
                            trust_anchors,
    - url: https://raw.githubusercontent.com/rustls/webpki-roots/b5d2438fce188490ae60193c187a3b0b02f61d54/webpki-roots/tests/verify.rs
      title: webpki-roots 1.0.12 tests/verify.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        fn rcgen_ee_for_name(name: String, issuer: &Issuer<'_, KeyPair>) -> CertificateDer<'static> {
            let mut ee = CertificateParams::new(vec![name.clone()]).unwrap();
            ee.distinguished_name.push(DnType::CommonName, name);
            ee.is_ca = IsCa::NoCa;
            let key_pair = KeyPair::generate().unwrap();
            ee.signed_by(&key_pair, issuer).unwrap().into()
summary: webpki-roots 1.0.12 supplies compiled trust anchors. Its upstream tests retrieve a CA report over HTTPS and separately sign and verify test certificates. Applications choose their own TLS configuration.
last_verified: 2026-12-10
confidence: "primary"
---

webpki-roots 1.0.12 supplies compiled trust anchors. Its upstream tests retrieve a CA report over HTTPS and separately sign and verify test certificates. Applications choose their own TLS configuration.
