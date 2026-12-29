---
schema_version: 3
description: The const-oid crate encodes and decodes object identifiers in BER and DER formats.
description_source: https://crates.io/api/v1/crates/const-oid/0.10.3
latest_known_version: 0.10.3
latest_known_version_source: https://index.crates.io/co/ns/const-oid
latest_known_version_checked: 2026-12-29
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: An object identifier names a value or algorithm without executing it.
aliases: []
registry: crates/const-oid
id: const-oid
name: const-oid
kind: package
ecosystem: crates
vendor: RustCrypto
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  note: An object identifier names a value or algorithm without executing it.
  since_version: null
  algorithm: null
  sources:
    - url: https://crates.io/api/v1/crates/const-oid/0.10.3
      title: const-oid 0.10.3 publisher description
      accessed: 2026-12-29
      published: 2026-11-10
      quote: Const-friendly implementation of the ISO/IEC Object Identifier (OID) standard
    - url: https://raw.githubusercontent.com/RustCrypto/formats/3c35e972cd4bbaf72c947364fdb964f8f95c3e9a/const-oid/Cargo.toml
      title: const-oid 0.10.3 Cargo.toml
      accessed: 2026-12-29
      published: 2026-11-10
      quote: |-
        Const-friendly implementation of the ISO/IEC Object Identifier (OID) standard
        as defined in ITU X.660, with support for BER/DER encoding/decoding as well as
        no_std + no_alloc (i.e. embedded) support
signatures:
  status: not-applicable
  note: An object identifier names a value or algorithm without executing it.
  since_version: null
  algorithm: null
  sources:
    - url: https://crates.io/api/v1/crates/const-oid/0.10.3
      title: const-oid 0.10.3 publisher description
      accessed: 2026-12-29
      published: 2026-11-10
      quote: Const-friendly implementation of the ISO/IEC Object Identifier (OID) standard
    - url: https://raw.githubusercontent.com/RustCrypto/formats/3c35e972cd4bbaf72c947364fdb964f8f95c3e9a/const-oid/Cargo.toml
      title: const-oid 0.10.3 Cargo.toml
      accessed: 2026-12-29
      published: 2026-11-10
      quote: |-
        Const-friendly implementation of the ISO/IEC Object Identifier (OID) standard
        as defined in ITU X.660, with support for BER/DER encoding/decoding as well as
        no_std + no_alloc (i.e. embedded) support
summary: Applications can use object identifiers to name algorithms. Encoding the identifier does not select or run one.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: crates/arbitrary
    constraint: ^1.4
    usage: possible
    source: https://index.crates.io/co/ns/const-oid
    basis: declared
    phase: runtime
  - target: crates/hex-literal
    constraint: ^1
    usage: possible
    source: https://index.crates.io/co/ns/const-oid
    basis: declared
    phase: build
  - target: crates/proptest
    constraint: ^1
    usage: possible
    source: https://index.crates.io/co/ns/const-oid
    basis: declared
    phase: build
  - target: crates/regex
    constraint: ^1
    usage: possible
    source: https://index.crates.io/co/ns/const-oid
    basis: declared
    phase: build
---

Applications can use object identifiers to name algorithms. Encoding the identifier does not select or run one.
