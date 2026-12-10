---
schema_version: 3
description: Python library for Apache Arrow.
description_source: https://pypi.org/pypi/pyarrow/json
latest_known_version: 26.0.1
latest_known_version_source: https://pypi.org/pypi/pyarrow/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: A PyArrow source build can fetch Arrow C++ dependencies, and its runtime filesystem APIs can contact cloud storage.
  phase: both
aliases: []
registry: pypi/pyarrow
dependencies: []
id: "pyarrow"
name: "pyarrow"
kind: "package"
ecosystem: "pypi"
vendor: "apache"
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: CMake fetches third-party libraries when building Arrow C++ with bundled dependencies. A prebuilt wheel avoids that build. Cloud filesystem use is explicit.
  sources:
    - url: https://arrow.apache.org/docs/developers/python/building.html
      title: pyarrow 26.0.1 network behavior
      accessed: 2026-12-10
      published: null
      quote: the Arrow C++ build chain may still be able to download and compile them
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Public-key authentication for this path has not been assessed.
  sources: []
summary: A PyArrow source build can fetch Arrow C++ dependencies, and its runtime filesystem APIs can contact cloud storage.
last_verified: 2026-12-10
confidence: "primary"
scope_sources:
  - id: trace-provider-1
    url: https://arrow.apache.org/docs/python/flight.html
    title: PyArrow Flight TLS transport
    published: null
    accessed: 2026-12-10
    quote: Location.for_grpc_tls()
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: A PyArrow source build can fetch Arrow C++ dependencies, and its runtime filesystem APIs can contact cloud storage.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: CMake fetches third-party libraries when building Arrow C++ with bundled dependencies. A prebuilt wheel avoids that build. Cloud filesystem use is explicit.
        source_refs: []
      - role: client
        capability: signatures
        status: unknown
        note: Public-key authentication for this path has not been assessed.
        source_refs: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: PyArrow Flight TLS transport
    operation: tls
    plane: data
    applies_when: Arrow Flight RPC connecting over gRPC TLS in a build that enables Flight with native gRPC.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: tool/grpc-core
        version_constraint: Native gRPC selected by the Arrow Flight build
        applies_when: Arrow Flight RPC connecting over gRPC TLS in a build that enables Flight with native gRPC.
        feature: PyArrow Flight TLS transport
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: tool/grpc-core
        version_constraint: Native gRPC selected by the Arrow Flight build
        applies_when: Arrow Flight RPC connecting over gRPC TLS in a build that enables Flight with native gRPC.
        feature: PyArrow Flight TLS transport
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

A PyArrow source build can fetch Arrow C++ dependencies, and its runtime filesystem APIs can contact cloud storage.

CMake fetches third-party libraries when building Arrow C++ with bundled dependencies. A prebuilt wheel avoids that build. Cloud filesystem use is explicit.
