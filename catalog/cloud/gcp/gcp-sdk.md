---
schema_version: 2
id: "gcp-sdk"
name: "Google Cloud Rust client libraries"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Google Cloud"
parent: "gcp"
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "standard releases from 2026-01-28"
  algorithm: "X25519MLKEM768"
  note: ""
  sources:
    - url: "https://docs.cloud.google.com/rust/docs/post-quantum-cryptography"
      title: "Post-quantum cryptography (PQC) support | Rust | Google Cloud
        Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "automatically negotiates post-quantum key exchange when connecting to
        supported Google Cloud services."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Keep the default rustls aws-lc-rs provider or verify the replacement."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://docs.cloud.google.com/rust/docs/post-quantum-cryptography"
docs_title: "Post-quantum cryptography (PQC) support | Rust | Google Cloud Documentation"
how_to_check: "Keep the default rustls aws-lc-rs provider or verify the replacement."
effective: "standard releases from 2026-01-28"
statements:
  - url: "https://docs.cloud.google.com/rust/docs/post-quantum-cryptography"
    title: "Post-quantum cryptography (PQC) support | Rust | Google Cloud
      Documentation"
    publisher: "Google Cloud"
    published: null
    accessed: "2026-12-04"
    kind: "documentation"
    quote: "The underlying TLS engine ( rustls with the default aws-lc-rs provider)
      automatically negotiates post-quantum key exchange when connecting to
      supported Google Cloud services."
headline_scope: tls
scope_sources:
  - url: https://docs.cloud.google.com/rust/docs/post-quantum-cryptography
    title: Post-quantum cryptography (PQC) support | Rust | Google Cloud Documentation
    published: null
    accessed: '2026-12-03'
    quote: automatically negotiates post-quantum key exchange when connecting to
      supported Google Cloud services.
    id: key-exchange-1
  - id: rustls-provider
    url: https://docs.cloud.google.com/rust/docs/post-quantum-cryptography
    title: Google Cloud Rust SDK PQC
    quote: The underlying TLS engine (`rustls` with the default `aws-lc-rs`
      provider) automatically negotiates post-quantum key exchange
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: Google Cloud Rust SDK outbound TLS
    operation: tls
    plane: data
    applies_when: Keep the default rustls aws-lc-rs provider or verify the replacement.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - rustls-provider
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: Keep the default rustls aws-lc-rs provider or verify the replacement.
        basis: primary
        since_version: standard releases from 2026-01-28
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: rustls
        target: crates/rustls
        version_constraint: The SDK’s default rustls/aws-lc-rs build
        applies_when: Keep the default rustls aws-lc-rs provider or verify the replacement.
        feature: Default Rust SDK TLS engine
        source_refs:
          - rustls-provider
        selection: selected
        evaluation:
          status: unresolved
          note: Google identifies this TLS engine and default provider. Review the version
            selected by the installed SDK.
---

Keep the default rustls aws-lc-rs provider or verify the replacement.

## Official statements

- [Post-quantum cryptography &#40;PQC&#41; support &#124; Rust &#124; Google Cloud Documentation](<https://docs.cloud.google.com/rust/docs/post-quantum-cryptography>) · read 2026-12-04
