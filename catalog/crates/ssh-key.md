---
schema_version: 1
id: "ssh-key"
name: "ssh-key"
kind: "package"
ecosystem: "crates"
vendor: "RustCrypto"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/ssh-key"
      title: "crates.io publisher metadata for ssh-key"
      published: null
      accessed: "2026-12-03"
      quote: "Pure Rust implementation of SSH key file format decoders/encoders as described in RFC4251/RFC4253 and OpenSSH key formats, as well as \"sshsig\" signatures"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The released key file and SSHSIG algorithm set is classical."
  sources:
    - url: "https://raw.githubusercontent.com/RustCrypto/SSH/master/ssh-key/src/algorithm.rs"
      title: "raw.githubusercontent.com · algorithm.rs"
      published: null
      accessed: "2026-12-03"
      quote: "pub enum Algorithm"
summary: "Check SSH key formats and optional SSH signatures where this dependency is used."
last_verified: "2026-12-03"
confidence: "primary"
---

Check SSH key formats and optional SSH signatures where this dependency is used.
