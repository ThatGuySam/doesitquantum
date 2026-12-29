---
schema_version: 3
description: Native bindings to the libssh2 library.
description_source: https://crates.io/api/v1/crates/libssh2-sys
latest_known_version: 0.3.4
latest_known_version_source: https://crates.io/api/v1/crates/libssh2-sys
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: crates/libssh2-sys
id: "libssh2-sys"
name: "libssh2-sys"
kind: "package"
ecosystem: "crates"
vendor: "rust-lang"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The build script can find libssh2 via vcpkg on MSVC or use pkg-config when LIBSSH2_SYS_USE_PKG_CONFIG is set. The bundled build selects the provider by target and features. The SSH method remains unverified.
  sources:
    - id: ssh-windows
      url: https://raw.githubusercontent.com/rust-lang/ssh2-rs/a054e888561f3c8d161bac1ee735ab0e0ea60807/libssh2-sys/build.rs
      title: libssh2-sys 0.3.4 build.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        if target.contains("windows") {
                cfg.define("LIBSSH2_WIN32", None);

                if env::var_os("CARGO_FEATURE_OPENSSL_ON_WIN32").is_some() {
                    cfg.define("LIBSSH2_OPENSSL", None);
    - id: ssh-cng
      url: https://raw.githubusercontent.com/rust-lang/ssh2-rs/a054e888561f3c8d161bac1ee735ab0e0ea60807/libssh2-sys/build.rs
      title: libssh2-sys 0.3.4 build.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        } else {
                    cfg.define("LIBSSH2_WINCNG", None);
                }
            } else {
    - id: ssh-openssl
      url: https://raw.githubusercontent.com/rust-lang/ssh2-rs/a054e888561f3c8d161bac1ee735ab0e0ea60807/libssh2-sys/build.rs
      title: libssh2-sys 0.3.4 build.rs
      published: null
      accessed: 2026-12-29
      quote: cfg.define("LIBSSH2_OPENSSL", None);
    - id: ssh-build-flags
      url: https://raw.githubusercontent.com/rust-lang/ssh2-rs/a054e888561f3c8d161bac1ee735ab0e0ea60807/libssh2-sys/Cargo.toml
      title: libssh2-sys 0.3.4 Cargo.toml
      published: null
      accessed: 2026-12-29
      quote: |-
        vendored-openssl = ["openssl-sys/vendored"]
        zlib-ng-compat = ["libz-sys/zlib-ng"]
        openssl-on-win32 = ["openssl-sys"]
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The native build selects the provider. Its identity alone leaves the server’s host key and signature algorithm unverified.
  sources:
    - id: ssh-unix
      url: https://raw.githubusercontent.com/rust-lang/ssh2-rs/a054e888561f3c8d161bac1ee735ab0e0ea60807/libssh2-sys/Cargo.toml
      title: libssh2-sys 0.3.4 Cargo.toml
      published: null
      accessed: 2026-12-29
      quote: |-
        [target."cfg(unix)".dependencies]
        openssl-sys = "0.9.35"

        [target."cfg(windows)".dependencies]
        openssl-sys = { version="0.9.35", optional = true }
summary: libssh2-sys 0.3.4 builds its bundled library with OpenSSL on Unix. Windows builds default to CNG and can select OpenSSL with openssl-on-win32. External libraries can differ.
last_verified: "2026-12-08"
confidence: "primary"
headline_scope: ssh
scope_sources:
  - id: trace-provider-3
    url: https://docs.rs/crate/libssh2-sys/0.3.4/source/Cargo.toml
    title: Native libssh2 bindings
    published: null
    accessed: 2026-12-10
    quote: Native bindings to the libssh2 library
  - id: ssh-external
    url: https://raw.githubusercontent.com/rust-lang/ssh2-rs/a054e888561f3c8d161bac1ee735ab0e0ea60807/libssh2-sys/build.rs
    title: libssh2-sys 0.3.4 build.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      if !zlib_ng_compat && try_vcpkg() {
              return;
  - id: ssh-vcpkg
    url: https://raw.githubusercontent.com/rust-lang/ssh2-rs/a054e888561f3c8d161bac1ee735ab0e0ea60807/libssh2-sys/build.rs
    title: libssh2-sys 0.3.4 build.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      #[cfg(target_env = "msvc")]
      fn try_vcpkg() -> bool {
          vcpkg::Config::new()
              .emit_includes(true)
              .probe("libssh2")
  - id: ssh-config
    url: https://raw.githubusercontent.com/rust-lang/ssh2-rs/a054e888561f3c8d161bac1ee735ab0e0ea60807/libssh2-sys/build.rs
    title: libssh2-sys 0.3.4 build.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      if env::var("LIBSSH2_SYS_USE_PKG_CONFIG").is_ok() {
              if zlib_ng_compat {
                  panic!(
                      "LIBSSH2_SYS_USE_PKG_CONFIG set, but cannot use zlib-ng-compat with system libssh2"
                  );
              }
              if let Ok(lib) = pkg_config::find_library("libssh2") {
scopes:
  - id: ssh
    label: Native libssh2 outbound SSH binding
    operation: ssh
    plane: data
    applies_when: A Rust client calls libssh2-sys 0.3.4 with a bundled or externally supplied libssh2 library.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - ssh-windows
      - ssh-unix
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: The build script can find libssh2 via vcpkg on MSVC or use pkg-config when LIBSSH2_SYS_USE_PKG_CONFIG is set. The bundled build selects the provider by target and features. The SSH method remains unverified.
        source_refs:
          - ssh-windows
          - ssh-cng
          - ssh-openssl
          - ssh-build-flags
          - ssh-external
          - ssh-vcpkg
          - ssh-config
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: Native libssh2 bindings
    operation: ssh
    plane: data
    applies_when: SSH through the selected native libssh2 library.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-3
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: tool/libssh2
        version_constraint: Vendored or system libssh2 build and crypto backend
        applies_when: SSH through the selected native libssh2 library.
        feature: Native libssh2 bindings
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: tool/libssh2
        version_constraint: Vendored or system libssh2 build and crypto backend
        applies_when: SSH through the selected native libssh2 library.
        feature: Native libssh2 bindings
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: crates/cc
    constraint: ^1.0.25
    usage: possible
    source: https://index.crates.io/li/bs/libssh2-sys
    basis: declared
    phase: build
  - target: crates/libc
    constraint: ^0.2
    usage: runtime
    source: https://index.crates.io/li/bs/libssh2-sys
    basis: declared
    phase: runtime
  - target: crates/libz-sys
    constraint: ^1.1.0
    usage: runtime
    source: https://index.crates.io/li/bs/libssh2-sys
    basis: declared
    phase: runtime
  - target: crates/openssl-sys
    constraint: ^0.9.35
    usage: possible
    source: https://index.crates.io/li/bs/libssh2-sys
    basis: declared
    phase: runtime
  - target: crates/pkg-config
    constraint: ^0.3.11
    usage: possible
    source: https://index.crates.io/li/bs/libssh2-sys
    basis: declared
    phase: build
  - target: crates/semver
    constraint: ^1
    usage: possible
    source: https://index.crates.io/li/bs/libssh2-sys
    basis: declared
    phase: build
  - target: crates/vcpkg
    constraint: ^0.2
    usage: possible
    source: https://index.crates.io/li/bs/libssh2-sys
    basis: declared
    phase: build
---

libssh2-sys 0.3.4 builds its bundled library with OpenSSL on Unix. Windows builds default to CNG and can select OpenSSL with openssl-on-win32. External libraries can differ.

For builds without zlib-ng-compat, the script can use vcpkg on MSVC before checking the pkg-config override. Confirm which library was linked before applying the bundled defaults.
