---
schema_version: 1
id: "ssh2"
name: "ssh2"
kind: "package"
ecosystem: "crates"
vendor: "rust-lang"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The Rust wrapper uses libssh2 and the configured cryptographic backend. The README does not establish SSH negotiation results."
  sources:
    - url: "https://raw.githubusercontent.com/alexcrichton/ssh2-rs/master/README.md"
      title: "ssh2-rs README"
      published: null
      accessed: "2026-12-03"
      quote: "This library depends on OpenSSL."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The Rust wrapper uses libssh2 and the configured cryptographic backend. The README does not establish SSH negotiation results."
  sources:
    - url: "https://raw.githubusercontent.com/alexcrichton/ssh2-rs/master/README.md"
      title: "ssh2-rs README"
      published: null
      accessed: "2026-12-03"
      quote: "This library depends on OpenSSL."
summary: "Check libssh2 and its crypto backend for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
---

Check libssh2 and its crypto backend for the effective algorithms.
