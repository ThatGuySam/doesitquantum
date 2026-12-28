---
schema_version: 3
description: HTTP/2-based RPC framework.
description_source: https://pypi.org/pypi/grpcio/json
latest_known_version: 1.86.1
latest_known_version_source: https://pypi.org/pypi/grpcio/json
latest_known_version_checked: 2026-12-15
status_changed: 2026-12-11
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
  requires: [api-call]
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
    - url: "https://raw.githubusercontent.com/grpc/grpc/v1.86.1/src/python/grpcio/grpc/__init__.py"
      title: "gRPC Python channel credentials"
      published: null
      accessed: "2026-12-28"
      quote: "Creates a ChannelCredentials for use with an SSL-enabled Channel."
    - url: "https://raw.githubusercontent.com/grpc/grpc/v1.86.1/src/python/grpcio/grpc/__init__.py"
      title: "gRPC Python TLS constructor"
      published: null
      accessed: "2026-12-28"
      quote: "def ssl_channel_credentials("
signatures:
  status: not-pq
  since_version: null
  algorithm: null
  note: The default bundled BoringSSL path in grpcio 1.86.0 does not accept ML-DSA TLS peer signatures. This covers default peer verification with TLS credentials. Custom system OpenSSL builds and subsequent gRPC releases require separate review.
  sources:
    - id: search-signatures-1
      url: https://raw.githubusercontent.com/grpc/grpc/v1.86.0/setup.py
      title: grpcio 1.86.0 build settings
      published: null
      accessed: 2026-12-11
      quote: '"GRPC_PYTHON_BUILD_SYSTEM_OPENSSL", "False"'
    - id: search-signatures-2
      url: https://api.github.com/repos/grpc/grpc/contents/third_party/boringssl-with-bazel?ref=v1.86.0
      title: gRPC 1.86.0 BoringSSL submodule reference
      published: null
      accessed: 2026-12-11
      quote: 427ec40cc8edc545253289232e885708c409e5ea
    - id: search-signatures-3
      url: https://raw.githubusercontent.com/google/boringssl/427ec40cc8edc545253289232e885708c409e5ea/ssl/test/runner/signature_algorithm_tests.go
      title: Bundled BoringSSL TLS default signature verification tests
      published: null
      accessed: 2026-12-11
      quote: "|| isMLDSA { verifyDefault = false"
    - id: search-signatures-4
      url: https://raw.githubusercontent.com/grpc/grpc/v1.86.0/src/core/tsi/ssl_transport_security.cc
      title: gRPC 1.86.0 TLS credential implementation
      published: null
      accessed: 2026-12-11
      quote: SSL_CTX_set_verify(ssl_context, SSL_VERIFY_PEER, nullptr);
summary: grpcio 1.86.0 can negotiate hybrid TLS with channel credentials and its bundled BoringSSL. The default verifier still uses classical signatures.
last_verified: 2026-12-11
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
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/grpc/grpc/v1.86.1/src/python/grpcio/grpc/__init__.py"
    title: "gRPC Python channel credentials"
    published: null
    accessed: "2026-12-28"
    quote: "Creates a ChannelCredentials for use with an SSL-enabled Channel."
  - id: "key-exchange-setup-2"
    url: "https://raw.githubusercontent.com/grpc/grpc/v1.86.1/src/python/grpcio/grpc/__init__.py"
    title: "gRPC Python TLS constructor"
    published: null
    accessed: "2026-12-28"
    quote: "def ssl_channel_credentials("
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
          - key-exchange-setup
          - key-exchange-setup-2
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
          - key-exchange-setup
          - key-exchange-setup-2
      - role: client
        capability: signatures
        source_refs:
          - search-signatures-1
          - search-signatures-2
          - search-signatures-3
          - search-signatures-4
        note: The default bundled BoringSSL path in grpcio 1.86.0 does not accept ML-DSA TLS peer signatures. This covers default peer verification with TLS credentials. Custom system OpenSSL builds and subsequent gRPC releases require separate review.
        status: not-pq
        basis: primary
        algorithm: null
        since_version: null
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
    constraint: '>=1.86.1; extra == "protobuf"'
    usage: possible
    source: https://pypi.org/pypi/grpcio/1.86.1/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: ~=4.12
    usage: runtime
    source: https://pypi.org/pypi/grpcio/1.86.1/json
    basis: declared
---

grpcio 1.86.0 can negotiate hybrid TLS with channel credentials and its bundled BoringSSL. The default verifier still uses classical signatures.
