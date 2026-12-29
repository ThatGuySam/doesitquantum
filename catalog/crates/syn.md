---
schema_version: 3
description: Parser for Rust source code.
description_source: https://crates.io/api/v1/crates/syn
latest_known_version: 3.0.12
latest_known_version_source: https://index.crates.io/3/s/syn
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  phase: build
  reason_code: dependency
  reason: The nightly repository tests use Reqwest to fetch Rust source when the cached revision is missing or different.
aliases: []
registry: crates/syn
dependencies:
  - target: crates/anyhow
    constraint: ^1
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: build
  - target: crates/automod
    constraint: ^1
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: build
  - target: crates/flate2
    constraint: ^1
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: build
  - target: crates/insta
    constraint: ^1
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: build
  - target: crates/proc-macro2
    constraint: ^1.0.91
    usage: runtime
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: runtime
  - target: crates/quote
    constraint: ^1.0.35
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: runtime
  - target: crates/rayon
    constraint: ^1
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: build
  - target: crates/ref-cast
    constraint: ^1
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: build
  - target: crates/reqwest
    constraint: ^0.13
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: build
    scope: The nightly repository tests can retrieve the configured Rust source archive over HTTPS when the cached revision is unavailable or different.
  - target: crates/rustversion
    constraint: ^1
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: build
  - target: crates/syn-test-suite
    constraint: ^0
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: build
  - target: crates/tar
    constraint: ^0.4.16
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: build
  - target: crates/termcolor
    constraint: ^1
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: build
  - target: crates/unicode-ident
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: runtime
  - target: crates/walkdir
    constraint: ^3
    usage: possible
    source: https://index.crates.io/3/s/syn
    basis: declared
    phase: build
id: "syn"
name: "syn"
kind: "package"
ecosystem: "crates"
vendor: "dtolnay"
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Reqwest handles TLS key exchange for the conditional test download. Parsing source does not initiate that request.
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for syn
      published: null
      accessed: 2026-12-03
      quote: Parser for Rust source code
    - url: https://raw.githubusercontent.com/dtolnay/syn/bf9c6c3923f583e5d27662eb4878d9047e5ef1b3/tests/test_round_trip.rs
      title: syn 3.0.12 tests/test_round_trip.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        #![cfg(not(syn_disable_nightly_tests))]
        #![cfg(not(miri))]
        #![recursion_limit = "1024"]
        #![feature(rustc_private)]
    - url: https://raw.githubusercontent.com/dtolnay/syn/bf9c6c3923f583e5d27662eb4878d9047e5ef1b3/tests/test_round_trip.rs
      title: syn 3.0.12 tests/test_round_trip.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        #[test]
        fn test_round_trip() {
            repo::rayon_init();
            repo::clone_rust();
    - url: https://raw.githubusercontent.com/dtolnay/syn/bf9c6c3923f583e5d27662eb4878d9047e5ef1b3/tests/test_precedence.rs
      title: syn 3.0.12 tests/test_precedence.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        #[test]
        fn test_rustc_precedence() {
            repo::rayon_init();
            repo::clone_rust();
    - url: https://raw.githubusercontent.com/dtolnay/syn/bf9c6c3923f583e5d27662eb4878d9047e5ef1b3/tests/repo/mod.rs
      title: syn 3.0.12 tests/repo/mod.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        pub fn clone_rust() {
            let needs_clone = match fs::read_to_string("tests/rust/COMMIT") {
                Err(_) => true,
                Ok(contents) => contents.trim() != REVISION,
            };
            if needs_clone {
                download_and_unpack().unwrap();
            }
    - url: https://raw.githubusercontent.com/dtolnay/syn/bf9c6c3923f583e5d27662eb4878d9047e5ef1b3/tests/repo/mod.rs
      title: syn 3.0.12 tests/repo/mod.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        fn download_and_unpack() -> Result<()> {
            let url = format!("https://github.com/rust-lang/rust/archive/{REVISION}.tar.gz");
            errorf!("downloading {url}\n");

            let response = reqwest::blocking::get(url)?.error_for_status()?;
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The HTTPS client and the archive host determine authentication for the test download.
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for syn
      published: null
      accessed: 2026-12-03
      quote: Parser for Rust source code
    - url: https://raw.githubusercontent.com/dtolnay/syn/bf9c6c3923f583e5d27662eb4878d9047e5ef1b3/tests/test_round_trip.rs
      title: syn 3.0.12 tests/test_round_trip.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        #![cfg(not(syn_disable_nightly_tests))]
        #![cfg(not(miri))]
        #![recursion_limit = "1024"]
        #![feature(rustc_private)]
    - url: https://raw.githubusercontent.com/dtolnay/syn/bf9c6c3923f583e5d27662eb4878d9047e5ef1b3/tests/test_round_trip.rs
      title: syn 3.0.12 tests/test_round_trip.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        #[test]
        fn test_round_trip() {
            repo::rayon_init();
            repo::clone_rust();
    - url: https://raw.githubusercontent.com/dtolnay/syn/bf9c6c3923f583e5d27662eb4878d9047e5ef1b3/tests/test_precedence.rs
      title: syn 3.0.12 tests/test_precedence.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        #[test]
        fn test_rustc_precedence() {
            repo::rayon_init();
            repo::clone_rust();
    - url: https://raw.githubusercontent.com/dtolnay/syn/bf9c6c3923f583e5d27662eb4878d9047e5ef1b3/tests/repo/mod.rs
      title: syn 3.0.12 tests/repo/mod.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        pub fn clone_rust() {
            let needs_clone = match fs::read_to_string("tests/rust/COMMIT") {
                Err(_) => true,
                Ok(contents) => contents.trim() != REVISION,
            };
            if needs_clone {
                download_and_unpack().unwrap();
            }
    - url: https://raw.githubusercontent.com/dtolnay/syn/bf9c6c3923f583e5d27662eb4878d9047e5ef1b3/tests/repo/mod.rs
      title: syn 3.0.12 tests/repo/mod.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        fn download_and_unpack() -> Result<()> {
            let url = format!("https://github.com/rust-lang/rust/archive/{REVISION}.tar.gz");
            errorf!("downloading {url}\n");

            let response = reqwest::blocking::get(url)?.error_for_status()?;
summary: Syn 3.0.12 parses Rust source locally. Its nightly repository tests can use Reqwest to fetch a missing or changed Rust source archive. The download’s TLS settings remain unverified.
last_verified: "2026-12-03"
confidence: "primary"
---

Syn 3.0.12 parses Rust source locally. Its nightly repository tests can use Reqwest to fetch a missing or changed Rust source archive. The download’s TLS settings remain unverified.
