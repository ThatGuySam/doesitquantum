---
schema_version: 3
description: HTTP/2-based RPC framework.
description_source: https://pypi.org/pypi/grpcio/json
latest_known_version: 1.86.0
latest_known_version_source: https://pypi.org/pypi/grpcio/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/grpcio
id: "grpcio"
name: "grpcio"
kind: "package"
ecosystem: "pypi"
vendor: "grpc"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-opt-in"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "Use TLS channel credentials. The reviewed grpcio 1.86.0 source defaults to bundled BoringSSL, which prefers the hybrid. System OpenSSL builds and explicit group overrides can differ."
  sources:
    - url: "https://raw.githubusercontent.com/grpc/grpc/v1.86.0/setup.py"
      title: "grpcio v1.86.0 build settings"
      published: null
      accessed: "2026-12-03"
      quote: "\"GRPC_PYTHON_BUILD_SYSTEM_OPENSSL\", \"False\""
    - url: "https://raw.githubusercontent.com/grpc/grpc/v1.86.0/src/core/tsi/ssl_transport_security.cc"
      title: "gRPC v1.86.0 TLS group selection"
      published: null
      accessed: "2026-12-03"
      quote: "BoringSSL: {X25519MLKEM768, X25519, P-256, P-384, P-521}"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from gRPC C-core TLS provider."
  sources:
    - url: "https://pypi.org/pypi/grpcio/json"
      title: "PyPI publisher metadata for grpcio"
      published: null
      accessed: "2026-12-03"
      quote: "HTTP/2-based RPC framework"
summary: "Check gRPC C-core TLS provider for the effective algorithms."
last_verified: "2026-12-06"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/grpc/grpc/v1.86.0/setup.py
    title: grpcio v1.86.0 build settings
    published: null
    accessed: '2026-12-03'
    quote: '"GRPC_PYTHON_BUILD_SYSTEM_OPENSSL", "False"'
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/grpc/grpc/v1.86.0/src/core/tsi/ssl_transport_security.cc
    title: gRPC v1.86.0 TLS group selection
    published: null
    accessed: '2026-12-03'
    quote: 'BoringSSL: {X25519MLKEM768, X25519, P-256, P-384, P-521}'
    id: key-exchange-2
  - url: https://pypi.org/pypi/grpcio/json
    title: PyPI publisher metadata for grpcio
    published: null
    accessed: '2026-12-03'
    quote: HTTP/2-based RPC framework
    id: signatures-1
scopes:
  - id: tls
    label: grpcio 1.86.0 bundled BoringSSL TLS
    operation: tls
    plane: data
    applies_when: grpcio 1.86.0 built with default bundled BoringSSL and using TLS credentials and compatible peers. System OpenSSL builds are separate.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: Use TLS channel credentials. The reviewed grpcio 1.86.0 source defaults to bundled BoringSSL, which prefers the hybrid. System OpenSSL builds and explicit group overrides can differ.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: Use TLS channel credentials. The reviewed grpcio 1.86.0 source defaults to bundled BoringSSL, which prefers the hybrid. System OpenSSL builds and explicit group overrides can differ.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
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
        group: requirement-1
        target: tool/boringssl
        version_constraint: BoringSSL bundled by grpcio 1.86.0
        applies_when: grpcio 1.86.0 built with default bundled BoringSSL and using TLS credentials and compatible peers. System OpenSSL builds are separate.
        feature: Default C-core TLS group provider
        source_refs:
          - key-exchange-1
          - key-exchange-2
        selection: selected
        evaluation:
          status: unresolved
          note: The documented source selects bundled BoringSSL by default and lists its hybrid group.
dependencies:
  - target: pypi/grpcio-tools
    constraint: '>=1.86.0; extra == "protobuf"'
    usage: possible
    source: https://pypi.org/pypi/grpcio/1.86.0/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: ~=4.12
    usage: runtime
    source: https://pypi.org/pypi/grpcio/1.86.0/json
    basis: declared
---

Check gRPC C-core TLS provider for the effective algorithms.
