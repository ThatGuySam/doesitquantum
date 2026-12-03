---
schema_version: 1
id: "native-tls"
name: "Rust native-tls"
kind: "software"
ecosystem: "crates"
vendor: "native-tls maintainers"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "inherits from: schannel, secure-transport or openssl; the target OS selects the backend."
  sources:
    - url: "https://docs.rs/native-tls/latest/native_tls/"
      title: "native_tls - Rust"
      published: null
      accessed: "2026-12-03"
      quote: "Secure Transport on OSX (via the security-framework crate), and OpenSSL (via the openssl crate) on all other platforms"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The release’s TLS signature selection and matching credentials were not established."
  sources: []
summary: "Inspect the target platform and the loaded TLS backend."
last_verified: "2026-12-03"
confidence: "unverified"
---

Inspect the target platform and the loaded TLS backend.
