---
schema_version: 3
description: Bindings to libssh2 for interacting with SSH servers and executing remote commands, forwarding local ports, etc.
description_source: https://crates.io/api/v1/crates/ssh2
latest_known_version: 0.9.7
latest_known_version_source: https://crates.io/api/v1/crates/ssh2
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: crates/ssh2
id: "ssh2"
name: ssh2 (Rust crate)
kind: "package"
ecosystem: "crates"
vendor: "rust-lang"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: Session::handshake calls libssh2. Session::method_pref lets the application order key exchange methods. The native library ignores unsupported methods, and the peer must support the selected exchange.
  sources:
    - id: ssh-dep
      url: https://raw.githubusercontent.com/rust-lang/ssh2-rs/a054e888561f3c8d161bac1ee735ab0e0ea60807/Cargo.toml
      title: ssh2 0.9.7 Cargo.toml
      published: null
      accessed: 2026-12-29
      quote: libssh2-sys = { path = "libssh2-sys", version = "0.3.4" }
    - id: ssh-connect
      url: https://raw.githubusercontent.com/rust-lang/ssh2-rs/a054e888561f3c8d161bac1ee735ab0e0ea60807/src/session.rs
      title: ssh2 0.9.7 src/session.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        /// Begin transport layer protocol negotiation with the connected host.
            ///
            /// You must call this after associating the session with a tcp stream
            /// via the `set_tcp_stream` function.
            pub fn handshake(&mut self) -> Result<(), Error> {
    - id: ssh-fd
      url: https://raw.githubusercontent.com/rust-lang/ssh2-rs/a054e888561f3c8d161bac1ee735ab0e0ea60807/src/session.rs
      title: ssh2 0.9.7 src/session.rs
      published: null
      accessed: 2026-12-29
      quote: raw::libssh2_session_handshake(raw, stream.as_raw_fd())
    - id: ssh-socket
      url: https://raw.githubusercontent.com/rust-lang/ssh2-rs/a054e888561f3c8d161bac1ee735ab0e0ea60807/src/session.rs
      title: ssh2 0.9.7 src/session.rs
      published: null
      accessed: 2026-12-29
      quote: raw::libssh2_session_handshake(raw, stream.as_raw_socket())
    - id: ssh-pref
      url: https://raw.githubusercontent.com/rust-lang/ssh2-rs/a054e888561f3c8d161bac1ee735ab0e0ea60807/src/session.rs
      title: ssh2 0.9.7 src/session.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        /// The preferences provided are a comma delimited list of preferred methods
            /// to use with the most preferred listed first and the least preferred
            /// listed last. If a method is listed which is not supported by libssh2 it
            /// will be ignored and not sent to the remote host during protocol
            /// negotiation.
            pub fn method_pref(&self, method_type: MethodType, prefs: &str) -> Result<(), Error> {
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: MethodType::HostKey controls host key preferences. The Rust binding alone does not establish which signature the server uses.
  sources:
    - id: ssh-methods
      url: https://raw.githubusercontent.com/rust-lang/ssh2-rs/a054e888561f3c8d161bac1ee735ab0e0ea60807/src/lib.rs
      title: ssh2 0.9.7 src/lib.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        Kex = raw::LIBSSH2_METHOD_KEX as isize,
            HostKey = raw::LIBSSH2_METHOD_HOSTKEY as isize,
summary: ssh2 0.9.7 delegates SSH negotiation to libssh2. The application can order key exchange and host key methods, subject to the linked library’s support.
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: ssh
scope_sources:
  - id: registry-1
    url: https://index.crates.io/ss/h2/ssh2
    title: ssh2 0.9.7 registry dependency declaration
    quote: '"name":"libssh2-sys","req":"^0.3.4"'
    published: null
    accessed: 2026-12-03
  - id: trace-provider-4
    url: https://crates.io/api/v1/crates/ssh2/0.9.7/dependencies
    title: Rust ssh2 client
    published: null
    accessed: 2026-12-10
    quote: libssh2-sys
  - id: ssh-flags
    url: https://raw.githubusercontent.com/rust-lang/ssh2-rs/a054e888561f3c8d161bac1ee735ab0e0ea60807/Cargo.toml
    title: ssh2 0.9.7 Cargo.toml
    published: null
    accessed: 2026-12-29
    quote: |-
      vendored-openssl = ["libssh2-sys/vendored-openssl"]
      openssl-on-win32 = ["libssh2-sys/openssl-on-win32"]
scopes:
  - id: ssh
    label: Rust ssh2 outbound SSH
    operation: ssh
    plane: data
    applies_when: A Rust application uses ssh2 0.9.7 to start an SSH session on an existing socket.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - registry-1
      - ssh-dep
      - ssh-methods
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Session::handshake calls libssh2. Session::method_pref lets the application order key exchange methods. The native library ignores unsupported methods, and the peer must support the selected exchange.
        source_refs:
          - ssh-dep
          - ssh-connect
          - ssh-fd
          - ssh-socket
          - ssh-pref
          - ssh-flags
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: libssh2-sys
        target: crates/libssh2-sys
        version_constraint: ^0.3.4
        applies_when: The ssh2 crate calls libssh2 through libssh2-sys for SSH key exchange.
        feature: Native libssh2 binding
        source_refs:
          - registry-1
          - ssh-dep
        selection: selected
        evaluation:
          status: unresolved
          note: The wrapper allows compatible libssh2-sys releases. Check the resolved binding, selected native library and session method preferences.
  - id: trace-2
    label: Rust ssh2 client
    operation: ssh
    plane: data
    applies_when: SSH through the libssh2 bindings declared by ssh2.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-4
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: crates/libssh2-sys
        version_constraint: libssh2-sys selected by Cargo
        applies_when: SSH through the libssh2 bindings declared by ssh2.
        feature: Rust ssh2 client
        source_refs:
          - trace-provider-4
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: crates/libssh2-sys
        version_constraint: libssh2-sys selected by Cargo
        applies_when: SSH through the libssh2 bindings declared by ssh2.
        feature: Rust ssh2 client
        source_refs:
          - trace-provider-4
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: crates/bitflags
    constraint: ^2
    usage: runtime
    source: https://index.crates.io/ss/h2/ssh2
    basis: declared
    phase: runtime
  - target: crates/libc
    constraint: ^0.2
    usage: runtime
    source: https://index.crates.io/ss/h2/ssh2
    basis: declared
    phase: runtime
  - target: crates/libssh2-sys
    constraint: ^0.3.4
    usage: runtime
    source: https://index.crates.io/ss/h2/ssh2
    basis: declared
    phase: runtime
  - target: crates/parking_lot
    constraint: ^0.12
    usage: runtime
    source: https://index.crates.io/ss/h2/ssh2
    basis: declared
    phase: runtime
  - target: crates/tempfile
    constraint: ^3
    usage: possible
    source: https://index.crates.io/ss/h2/ssh2
    basis: declared
    phase: build
---

ssh2 0.9.7 delegates SSH negotiation to libssh2. The application can order key exchange and host key methods, subject to the linked library’s support.

The openssl-on-win32 feature passes through to libssh2-sys. Check the actual native library build before relying on a provider default.
