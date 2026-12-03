---
schema_version: 1
id: "deno"
name: "Deno"
kind: "runtime"
ecosystem: "runtime"
vendor: "Deno"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "inherits from: rustls 0.23.40 with aws-lc-rs in Deno 2.9.8, where the hybrid is present but its effective preference depends on the resolved Cargo features."
  sources:
    - url: "https://raw.githubusercontent.com/denoland/deno/main/Cargo.toml"
      title: "raw.githubusercontent.com/denoland/deno/main/Cargo.toml"
      published: null
      accessed: "2026-12-03"
      quote: "rustls = { version = \"=0.23.46\", default-features = false"
    - url: "https://raw.githubusercontent.com/denoland/deno/v2.9.8/Cargo.toml"
      title: "raw.githubusercontent.com/denoland/deno/v2.9.8/Cargo.toml"
      published: null
      accessed: "2026-12-03"
      quote: "rustls = { version = \"=0.23.40\", default-features = false"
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
confidence: "unverified"
statement_hosts:
  - "docs.deno.com"
statements:
  - url: "https://docs.deno.com/runtime/reference/web_platform_apis/"
    title: "Web Platform APIs"
    publisher: "Deno"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Deno 2.9 implements the NIST post-quantum algorithms from the WICG Modern Algorithms in the Web Cryptography API draft: ML-DSA and SLH-DSA signatures, and ML-KEM key encapsulation."
---

Check Deno’s enabled rustls features and effective provider.

## Official statements

- [Web Platform APIs](<https://docs.deno.com/runtime/reference/web_platform_apis/>) · read 2026-12-03
