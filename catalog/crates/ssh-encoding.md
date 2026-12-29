---
schema_version: 3
description: The ssh-encoding crate encodes and decodes SSH data types.
description_source: https://crates.io/api/v1/crates/ssh-encoding/0.4.4
latest_known_version: 0.4.4
latest_known_version_source: https://index.crates.io/ss/h-/ssh-encoding
latest_known_version_checked: 2026-12-29
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The codec converts SSH values to and from binary data.
aliases: []
registry: crates/ssh-encoding
id: ssh-encoding
name: ssh-encoding
kind: package
ecosystem: crates
vendor: RustCrypto
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  note: The codec converts SSH values to and from binary data.
  since_version: null
  algorithm: null
  sources:
    - url: https://crates.io/api/v1/crates/ssh-encoding/0.4.4
      title: ssh-encoding 0.4.4 publisher description
      accessed: 2026-12-29
      published: 2026-12-29
      quote: Pure Rust implementation of SSH data type decoders/encoders as described in RFC4251
    - url: https://raw.githubusercontent.com/RustCrypto/SSH/fd0a0382112667cb9c556f433f66a7e3f317229c/ssh-encoding/README.md
      title: ssh-encoding 0.4.4 README.md
      accessed: 2026-12-29
      published: 2026-12-29
      quote: |-
        Pure Rust implementation of SSH data type decoders/encoders as described
        in [RFC4251].
    - url: https://raw.githubusercontent.com/RustCrypto/SSH/fd0a0382112667cb9c556f433f66a7e3f317229c/ssh-encoding/README.md
      title: ssh-encoding 0.4.4 README.md
      accessed: 2026-12-29
      published: 2026-12-29
      quote: Use `Decoder::from_bytes` to decode binary SSH data.
signatures:
  status: not-applicable
  note: The codec converts SSH values to and from binary data.
  since_version: null
  algorithm: null
  sources:
    - url: https://crates.io/api/v1/crates/ssh-encoding/0.4.4
      title: ssh-encoding 0.4.4 publisher description
      accessed: 2026-12-29
      published: 2026-12-29
      quote: Pure Rust implementation of SSH data type decoders/encoders as described in RFC4251
    - url: https://raw.githubusercontent.com/RustCrypto/SSH/fd0a0382112667cb9c556f433f66a7e3f317229c/ssh-encoding/README.md
      title: ssh-encoding 0.4.4 README.md
      accessed: 2026-12-29
      published: 2026-12-29
      quote: |-
        Pure Rust implementation of SSH data type decoders/encoders as described
        in [RFC4251].
    - url: https://raw.githubusercontent.com/RustCrypto/SSH/fd0a0382112667cb9c556f433f66a7e3f317229c/ssh-encoding/README.md
      title: ssh-encoding 0.4.4 README.md
      accessed: 2026-12-29
      published: 2026-12-29
      quote: Use `Decoder::from_bytes` to decode binary SSH data.
summary: The application handles the SSH connection and authentication. This crate handles the data format.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: crates/base64ct
    constraint: ^1.8
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-encoding
    basis: declared
    phase: runtime
  - target: crates/bytes
    constraint: ^1.11
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-encoding
    basis: declared
    phase: runtime
  - target: crates/crypto-bigint
    constraint: ^0.7
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-encoding
    basis: declared
    phase: runtime
  - target: crates/ctutils
    constraint: ^0.4.8
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-encoding
    basis: declared
    phase: runtime
  - target: crates/digest
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-encoding
    basis: declared
    phase: runtime
  - target: crates/hex-literal
    constraint: ^1
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-encoding
    basis: declared
    phase: build
  - target: crates/pem-rfc7468
    constraint: ^1
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-encoding
    basis: declared
    phase: runtime
  - target: crates/ssh-derive
    constraint: ^0.4.3
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-encoding
    basis: declared
    phase: runtime
  - target: crates/zeroize
    constraint: ^1.8
    usage: possible
    source: https://index.crates.io/ss/h-/ssh-encoding
    basis: declared
    phase: runtime
---

The application handles the SSH connection and authentication. This crate handles the data format.
