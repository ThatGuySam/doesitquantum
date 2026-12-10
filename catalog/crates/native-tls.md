---
schema_version: 3
description: A wrapper over a platform's native TLS implementation.
description_source: https://crates.io/api/v1/crates/native-tls
latest_known_version: 0.2.18
latest_known_version_source: https://crates.io/api/v1/crates/native-tls
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: crates/native-tls
id: "native-tls"
name: "Rust native-tls"
kind: "software"
ecosystem: "crates"
vendor: "native-tls maintainers"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "needs-info"
  since_version: null
  algorithm: null
  note: "On OpenSSL 3.5, the default key shares include X25519MLKEM768. Windows and macOS use their own platform-specific TLS implementations."
  sources:
    - url: "https://docs.rs/native-tls/latest/native_tls/"
      title: "native_tls - Rust"
      published: null
      accessed: "2026-12-03"
      quote: "Secure Transport on OSX (via the security-framework crate), and OpenSSL (via the openssl crate) on all other platforms"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/NEWS.md"
      title: "OpenSSL 3.5 release notes"
      published: null
      accessed: "2026-12-03"
      quote: "The default TLS keyshares have been changed to offer X25519MLKEM768"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The release’s TLS signature selection and matching credentials were not established."
  sources: []
summary: "Inspect the target platform and the loaded TLS backend."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://docs.rs/native-tls/latest/native_tls/
    title: native_tls - Rust
    published: null
    accessed: 2026-12-03
    quote: Secure Transport on OSX (via the security-framework crate), and OpenSSL (via the openssl crate) on all other platforms
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/NEWS.md
    title: OpenSSL 3.5 release notes
    published: null
    accessed: 2026-12-03
    quote: The default TLS keyshares have been changed to offer X25519MLKEM768
    id: key-exchange-2
  - id: registry-1
    url: https://index.crates.io/na/ti/native-tls
    title: Rust native-tls 0.2.18 registry dependency declaration
    quote: '"name":"openssl","req":"^0.10.75"'
    published: null
    accessed: 2026-12-03
  - id: windows-schannel
    url: https://docs.rs/native-tls/0.2.18/native_tls/
    title: native-tls platform providers
    published: null
    accessed: 2026-12-03
    quote: This crate uses SChannel on Windows
  - id: trace-provider-5
    url: https://docs.rs/native-tls/0.2.18/native_tls/
    title: Rust native-tls OpenSSL backend
    published: null
    accessed: 2026-12-10
    quote: OpenSSL (via the
scopes:
  - id: tls
    label: Rust native TLS on supported platforms
    operation: tls
    plane: data
    applies_when: Inspect the target platform and the loaded TLS backend.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        note: On OpenSSL 3.5, the default key shares include X25519MLKEM768. Windows and macOS use their own platform-specific TLS implementations.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: server
        capability: key_exchange
        status: needs-info
        note: On OpenSSL 3.5, the default key shares include X25519MLKEM768. Windows and macOS use their own platform-specific TLS implementations.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: native-tls
        target: tool/schannel
        version_constraint: Windows platform TLS
        applies_when: Inspect the target platform and the loaded TLS backend.
        feature: Windows Schannel backend
        source_refs:
          - windows-schannel
        selection: eligible
        evaluation:
          status: unresolved
          note: Verify the installed provider, enabled groups and applicable platform.
      - id: requirement-2
        role: client
        capability: key_exchange
        group: native-tls
        target: tool/secure-transport
        version_constraint: macOS native-tls using Secure Transport
        applies_when: Inspect the target platform and the loaded TLS backend.
        feature: macOS Secure Transport backend
        source_refs:
          - key-exchange-1
        selection: eligible
        evaluation:
          status: unresolved
          note: This is the platform backend documented by the reviewed crate. The selected target remains unknown.
      - id: requirement-3
        role: client
        capability: key_exchange
        group: native-tls
        target: crates/openssl
        version_constraint: ^0.10.75
        applies_when: Inspect the target platform and the loaded TLS backend.
        feature: OpenSSL backend on platforms other than Windows and macOS
        source_refs:
          - registry-1
          - key-exchange-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The 0.2.18 registry record declares this package. Check the installed version and selected configuration for the named operation.
  - id: trace-2
    label: Rust native-tls OpenSSL backend
    operation: tls
    plane: data
    applies_when: Targets other than Windows and Apple platforms on the OpenSSL backend.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-5
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: tool/openssl
        version_constraint: native-tls 0.2.18 linked to OpenSSL
        applies_when: Targets other than Windows and Apple platforms on the OpenSSL backend.
        feature: Rust native-tls OpenSSL backend
        source_refs:
          - trace-provider-5
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: tool/openssl
        version_constraint: native-tls 0.2.18 linked to OpenSSL
        applies_when: Targets other than Windows and Apple platforms on the OpenSSL backend.
        feature: Rust native-tls OpenSSL backend
        source_refs:
          - trace-provider-5
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: crates/libc
    constraint: ^0.2.170
    usage: possible
    source: https://index.crates.io/na/ti/native-tls
    basis: declared
  - target: crates/log
    constraint: ^0.4.27
    usage: possible
    source: https://index.crates.io/na/ti/native-tls
    basis: declared
  - target: crates/openssl
    constraint: ^0.10.75
    usage: possible
    source: https://index.crates.io/na/ti/native-tls
    basis: declared
  - target: crates/openssl-probe
    constraint: ^0.2.1
    usage: possible
    source: https://index.crates.io/na/ti/native-tls
    basis: declared
  - target: crates/openssl-sys
    constraint: ^0.9.111
    usage: possible
    source: https://index.crates.io/na/ti/native-tls
    basis: declared
  - target: crates/schannel
    constraint: ^0.1.28
    usage: possible
    source: https://index.crates.io/na/ti/native-tls
    basis: declared
  - target: crates/security-framework
    constraint: ^3.5.1
    usage: possible
    source: https://index.crates.io/na/ti/native-tls
    basis: declared
  - target: crates/security-framework-sys
    constraint: ^2.15.0
    usage: possible
    source: https://index.crates.io/na/ti/native-tls
    basis: declared
  - target: crates/tempfile
    constraint: ^3.1.0
    usage: possible
    source: https://index.crates.io/na/ti/native-tls
    basis: declared
---

Inspect the target platform and the loaded TLS backend.
