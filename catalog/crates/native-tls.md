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
  status: "needs-info"
  since_version: null
  algorithm: null
  note: "On OpenSSL 3.5, the default key shares include X25519MLKEM768. Windows and macOS use their own platform-specific TLS implementations."
  sources:
    - url: "https://docs.rs/native-tls/latest/native_tls/"
      title: "native_tls - Rust"
      published: null
      accessed: "2026-12-03"
      quote: "Secure Transport on OSX (via the security-framework crate), and OpenSSL (via the openssl crate) on all other platforms"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/NEWS.md"
      title: "OpenSSL 3.5 release notes"
      published: null
      accessed: "2026-12-03"
      quote: "The default TLS keyshares have been changed to offer X25519MLKEM768"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The release’s TLS signature selection and matching credentials were not established."
  sources: []
summary: "Inspect the target platform and the loaded TLS backend."
last_verified: "2026-12-03"
confidence: "primary"
---

Inspect the target platform and the loaded TLS backend.
