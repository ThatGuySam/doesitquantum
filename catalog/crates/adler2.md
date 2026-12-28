---
schema_version: 3
description: The adler2 crate computes Adler-32 checksums for data in Rust programs.
description_source: https://raw.githubusercontent.com/oyvindln/adler2/89a031a0f42eeff31c70dc598b398cbf31f1680f/README.md
latest_known_version: 2.0.1
latest_known_version_source: https://index.crates.io/ad/le/adler2
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-28
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The checksum operation works on local data without network connections or public-key operations.
aliases: []
registry: crates/adler2
id: adler2
name: adler2
kind: package
ecosystem: crates
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/oyvindln/adler2/89a031a0f42eeff31c70dc598b398cbf31f1680f/README.md
      title: adler2 2.0.1 README
      published: null
      accessed: 2026-12-28
      quote: |-
        This crate provides a simple implementation of the Adler-32 checksum, used in
        the zlib compression format.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/oyvindln/adler2/89a031a0f42eeff31c70dc598b398cbf31f1680f/README.md
      title: adler2 2.0.1 README
      published: null
      accessed: 2026-12-28
      quote: |-
        This crate provides a simple implementation of the Adler-32 checksum, used in
        the zlib compression format.
summary: An Adler-32 checksum involves neither key exchange nor digital signatures.
last_verified: 2026-12-28
confidence: primary
upstream_url: https://github.com/oyvindln/adler2
dependencies:
  - target: crates/rustc-std-workspace-core
    constraint: ^1.0.0
    usage: possible
    source: https://index.crates.io/ad/le/adler2
    basis: declared
    phase: runtime
---

An Adler-32 checksum involves neither key exchange nor digital signatures.

The crate computes checksums for formats such as zlib. Any transport carrying the data is outside this scope.
