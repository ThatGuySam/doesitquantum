---
schema_version: 3
description: gRPC C-core can use the vendored BoringSSL library for TLS.
description_source: https://raw.githubusercontent.com/grpc/grpc/v1.86.0/Makefile
latest_known_version: v1.86.1
latest_known_version_source: https://api.github.com/repos/grpc/grpc/releases/latest
latest_known_version_checked: 2026-12-29
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: gRPC C-core can use the vendored BoringSSL library for TLS.
aliases: []
id: grpc-core
name: gRPC C-core transport
kind: software
ecosystem: tool
vendor: gRPC project
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  algorithm: null
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/grpc/grpc/v1.86.0/Makefile
      title: gRPC C-core transport upstream source
      published: null
      accessed: 2026-12-10
      quote: only support building boringssl from submodule
signatures:
  status: unknown
  algorithm: null
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/grpc/grpc/v1.86.0/Makefile
      title: gRPC C-core transport upstream source
      published: null
      accessed: 2026-12-10
      quote: only support building boringssl from submodule
summary: gRPC C-core can use the vendored BoringSSL library for TLS.
last_verified: 2026-12-10
confidence: primary
dependencies:
  - target: tool/boringssl
    basis: declared
    phase: runtime
    usage: possible
    constraint: TLS in gRPC C-core builds using their vendored BoringSSL submodule
    source: https://raw.githubusercontent.com/grpc/grpc/v1.86.0/Makefile
headline_scope: grpc-vendored
scopes:
  - id: grpc-vendored
    label: gRPC C-core with vendored BoringSSL
    operation: tls
    plane: data
    applies_when: A gRPC C-core 1.86.0 or 1.86.1 client built with the upstream Makefile and EMBED_OPENSSL=true uses certificate-authenticated TLS.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - transport-1
      - transport-2
      - transport-3
      - transport-4
      - transport-5
      - transport-6
      - transport-7
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: tls-exchange
        group: transport
        role: client
        capability: key_exchange
        feature: gRPC C-core with vendored BoringSSL
        target: tool/boringssl
        version_constraint: BoringSSL submodule embedded in the corresponding gRPC 1.86.0 or 1.86.1 build
        applies_when: A gRPC C-core 1.86.0 or 1.86.1 client built with the upstream Makefile and EMBED_OPENSSL=true uses certificate-authenticated TLS.
        source_refs:
          - transport-1
          - transport-2
          - transport-3
          - transport-4
          - transport-5
          - transport-6
          - transport-7
        selection: selected
        evaluation:
          status: unresolved
          note: The vendored revision, TLS policy and peer credentials need review. CMake builds can instead select system OpenSSL.
      - id: tls-signatures
        group: transport
        role: client
        capability: signatures
        feature: gRPC C-core with vendored BoringSSL
        target: tool/boringssl
        version_constraint: BoringSSL submodule embedded in the corresponding gRPC 1.86.0 or 1.86.1 build
        applies_when: A gRPC C-core 1.86.0 or 1.86.1 client built with the upstream Makefile and EMBED_OPENSSL=true uses certificate-authenticated TLS.
        source_refs:
          - transport-1
          - transport-2
          - transport-3
          - transport-4
          - transport-5
          - transport-6
          - transport-7
        selection: selected
        evaluation:
          status: unresolved
          note: The vendored revision, TLS policy and peer credentials need review. CMake builds can instead select system OpenSSL.
scope_sources:
  - id: transport-1
    title: gRPC 1.86.1 vendored TLS build
    url: https://raw.githubusercontent.com/grpc/grpc/v1.86.1/Makefile
    published: null
    accessed: 2026-12-29
    quote: |-
      ifeq ($(EMBED_OPENSSL),true)
      OPENSSL_DEP += $(LIBDIR)/$(CONFIG)/libboringssl.a
      OPENSSL_MERGE_LIBS += $(LIBDIR)/$(CONFIG)/libboringssl.a
      OPENSSL_MERGE_OBJS += $(LIBBORINGSSL_OBJS)
  - id: transport-2
    title: gRPC 1.86.1 client handshake state
    url: https://raw.githubusercontent.com/grpc/grpc/v1.86.1/src/core/tsi/ssl_transport_security.cc
    published: null
    accessed: 2026-12-29
    quote: |-
      if (is_client) {
          int ssl_result;
          SSL_set_connect_state(ssl);
  - id: transport-3
    title: gRPC 1.86.1 TLS handshake
    url: https://raw.githubusercontent.com/grpc/grpc/v1.86.1/src/core/tsi/ssl_transport_security.cc
    published: null
    accessed: 2026-12-29
    quote: ssl_result = SSL_do_handshake(ssl);
  - id: transport-4
    title: gRPC 1.86.0 vendored TLS build
    url: https://raw.githubusercontent.com/grpc/grpc/v1.86.0/Makefile
    published: null
    accessed: 2026-12-29
    quote: |-
      ifeq ($(EMBED_OPENSSL),true)
      OPENSSL_DEP += $(LIBDIR)/$(CONFIG)/libboringssl.a
      OPENSSL_MERGE_LIBS += $(LIBDIR)/$(CONFIG)/libboringssl.a
      OPENSSL_MERGE_OBJS += $(LIBBORINGSSL_OBJS)
  - id: transport-5
    title: gRPC 1.86.0 client handshake state
    url: https://raw.githubusercontent.com/grpc/grpc/v1.86.0/src/core/tsi/ssl_transport_security.cc
    published: null
    accessed: 2026-12-29
    quote: |-
      if (is_client) {
          int ssl_result;
          SSL_set_connect_state(ssl);
  - id: transport-6
    title: gRPC 1.86.0 TLS handshake
    url: https://raw.githubusercontent.com/grpc/grpc/v1.86.0/src/core/tsi/ssl_transport_security.cc
    published: null
    accessed: 2026-12-29
    quote: ssl_result = SSL_do_handshake(ssl);
  - id: transport-7
    title: gRPC 1.86.1 alternative CMake provider
    url: https://raw.githubusercontent.com/grpc/grpc/v1.86.1/cmake/ssl.cmake
    published: null
    accessed: 2026-12-29
    quote: |-
      elseif(gRPC_SSL_PROVIDER STREQUAL "package")
        # OpenSSL installation directory can be configured by setting OPENSSL_ROOT_DIR
        # We expect to locate OpenSSL using the built-in cmake module as the openssl
        # project itself does not provide installation support in its CMakeLists.txt
        # See https://cmake.org/cmake/help/v3.6/module/FindOpenSSL.html
        find_package(OpenSSL REQUIRED)
---

gRPC C-core can use the vendored BoringSSL library for TLS.
