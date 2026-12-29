---
schema_version: 3
description: The pkcs8 crate handles private key documents in the PKCS#8 format.
description_source: https://crates.io/api/v1/crates/pkcs8/0.11.0
latest_known_version: 0.11.0
latest_known_version_source: https://index.crates.io/pk/cs/pkcs8
latest_known_version_checked: 2026-12-29
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Key storage and optional password protection involve neither a peer exchange nor signing.
aliases: []
registry: crates/pkcs8
id: pkcs8
name: pkcs8
kind: package
ecosystem: crates
vendor: RustCrypto
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  note: Key storage and optional password protection involve neither a peer exchange nor signing.
  since_version: null
  algorithm: null
  sources:
    - url: https://crates.io/api/v1/crates/pkcs8/0.11.0
      title: pkcs8 0.11.0 publisher description
      accessed: 2026-12-29
      published: 2026-04-27
      quote: Private-Key Information Syntax Specification (RFC 5208)
    - url: https://raw.githubusercontent.com/RustCrypto/formats/a582243775ec15a53ac1797b679e63344d0104d1/pkcs8/README.md
      title: pkcs8 0.11.0 README.md
      accessed: 2026-12-29
      published: 2026-04-27
      quote: |-
        PKCS#8 is a format for cryptographic private keys, often containing pairs
        of private and public keys.
    - url: https://raw.githubusercontent.com/RustCrypto/formats/a582243775ec15a53ac1797b679e63344d0104d1/pkcs8/README.md
      title: pkcs8 0.11.0 README.md
      accessed: 2026-12-29
      published: 2026-04-27
      quote: PKCS#8 private keys can optionally be encrypted under a password
signatures:
  status: not-applicable
  note: Key storage and optional password protection involve neither a peer exchange nor signing.
  since_version: null
  algorithm: null
  sources:
    - url: https://crates.io/api/v1/crates/pkcs8/0.11.0
      title: pkcs8 0.11.0 publisher description
      accessed: 2026-12-29
      published: 2026-04-27
      quote: Private-Key Information Syntax Specification (RFC 5208)
    - url: https://raw.githubusercontent.com/RustCrypto/formats/a582243775ec15a53ac1797b679e63344d0104d1/pkcs8/README.md
      title: pkcs8 0.11.0 README.md
      accessed: 2026-12-29
      published: 2026-04-27
      quote: |-
        PKCS#8 is a format for cryptographic private keys, often containing pairs
        of private and public keys.
    - url: https://raw.githubusercontent.com/RustCrypto/formats/a582243775ec15a53ac1797b679e63344d0104d1/pkcs8/README.md
      title: pkcs8 0.11.0 README.md
      accessed: 2026-12-29
      published: 2026-04-27
      quote: PKCS#8 private keys can optionally be encrypted under a password
summary: PKCS#8 describes how a key is stored. The application using that key chooses the exchange or signature scheme.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: crates/ctutils
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/pk/cs/pkcs8
    basis: declared
    phase: runtime
  - target: crates/der
    constraint: ^0.8.0-rc.12
    usage: runtime
    source: https://index.crates.io/pk/cs/pkcs8
    basis: declared
    phase: runtime
  - target: crates/getrandom
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/pk/cs/pkcs8
    basis: declared
    phase: runtime
  - target: crates/hex-literal
    constraint: ^1
    usage: possible
    source: https://index.crates.io/pk/cs/pkcs8
    basis: declared
    phase: build
  - target: crates/pkcs5
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/pk/cs/pkcs8
    basis: declared
    phase: runtime
  - target: crates/rand_core
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/pk/cs/pkcs8
    basis: declared
    phase: runtime
  - target: crates/spki
    constraint: ^0.8
    usage: runtime
    source: https://index.crates.io/pk/cs/pkcs8
    basis: declared
    phase: runtime
  - target: crates/tempfile
    constraint: ^3
    usage: possible
    source: https://index.crates.io/pk/cs/pkcs8
    basis: declared
    phase: build
---

PKCS#8 describes how a key is stored. The application using that key chooses the exchange or signature scheme.
