---
schema_version: 2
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
last_verified: "2026-12-03"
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
    label: grpcio C-core TLS
    operation: tls
    plane: data
    applies_when: gRPC TLS credentials using the bundled or selected gRPC C-core provider.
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
        note: Use TLS channel credentials. The reviewed grpcio 1.86.0 source defaults to bundled BoringSSL, which prefers the hybrid. System OpenSSL builds
          and explicit group overrides can differ.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: Use TLS channel credentials. The reviewed grpcio 1.86.0 source defaults to bundled BoringSSL, which prefers the hybrid. System OpenSSL builds
          and explicit group overrides can differ.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check gRPC C-core TLS provider for the effective algorithms.
