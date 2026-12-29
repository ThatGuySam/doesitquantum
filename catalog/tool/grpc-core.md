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
---

gRPC C-core can use the vendored BoringSSL library for TLS.
