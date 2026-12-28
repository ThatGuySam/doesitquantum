---
schema_version: 3
description: The utf8_iter crate reads characters from byte slices that can contain invalid UTF-8.
description_source: https://raw.githubusercontent.com/hsivonen/utf8_iter/17ac91ec5c6e18cf31a38dc1c0a704aebd35bb1f/README.md
latest_known_version: 1.1.0
latest_known_version_source: https://index.crates.io/ut/f8/utf8_iter
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-28
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The iterator reads bytes in memory without a network connection or public-key operation.
aliases: []
registry: crates/utf8_iter
id: utf8_iter
name: utf8_iter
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
    - url: https://raw.githubusercontent.com/hsivonen/utf8_iter/17ac91ec5c6e18cf31a38dc1c0a704aebd35bb1f/README.md
      title: utf8_iter 1.1.0 README
      published: null
      accessed: 2026-12-28
      quote: utf8_iter provides iteration by `char` over potentially-invalid UTF-8 `&[u8]`
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/hsivonen/utf8_iter/17ac91ec5c6e18cf31a38dc1c0a704aebd35bb1f/README.md
      title: utf8_iter 1.1.0 README
      published: null
      accessed: 2026-12-28
      quote: utf8_iter provides iteration by `char` over potentially-invalid UTF-8 `&[u8]`
summary: Iterating over UTF-8 input does not exchange keys or sign data.
last_verified: 2026-12-28
confidence: primary
upstream_url: https://github.com/hsivonen/utf8_iter
dependencies:
  - target: crates/utf_types
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/ut/f8/utf8_iter
    basis: declared
    phase: runtime
---

Iterating over UTF-8 input does not exchange keys or sign data.

The iterator can report decoding errors separately from replacement characters already present in the input.
