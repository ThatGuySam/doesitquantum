---
schema_version: 3
description: Google Cloud Kms API client library.
description_source: https://pypi.org/pypi/google-cloud-kms/json
latest_known_version: 3.19.0
latest_known_version_source: https://pypi.org/pypi/google-cloud-kms/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/google-cloud-kms
id: "google-cloud-kms"
name: "google-cloud-kms"
kind: "package"
ecosystem: "pypi"
vendor: "googleapis"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from gRPC or HTTP transport and Google Cloud KMS operations."
  sources:
    - url: "https://pypi.org/pypi/google-cloud-kms/json"
      title: "PyPI publisher metadata for google-cloud-kms"
      published: null
      accessed: "2026-12-03"
      quote: "Google Cloud Kms API client library"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Google Cloud KMS and API authentication."
  sources:
    - url: "https://pypi.org/pypi/google-cloud-kms/json"
      title: "PyPI publisher metadata for google-cloud-kms"
      published: null
      accessed: "2026-12-03"
      quote: "Google Cloud Kms API client library"
summary: "Check gRPC or HTTP transport and Google Cloud KMS operations for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/google-cloud-kms/json
    title: PyPI publisher metadata for google-cloud-kms
    published: null
    accessed: '2026-12-03'
    quote: Google Cloud Kms API client library
    id: key-exchange-1
  - url: https://pypi.org/pypi/google-cloud-kms/json
    title: PyPI publisher metadata for google-cloud-kms
    published: null
    accessed: '2026-12-03'
    quote: Google Cloud Kms API client library
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/google-cloud-kms/3.19.0/json
    title: google-cloud-kms 3.19.0 registry dependency declaration
    quote: grpcio<2.0.0,>=1.59.0
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: Cloud KMS Python gRPC TLS
    operation: tls
    plane: data
    applies_when: The gRPC client path. The remote KMS signing and decapsulation operations have separate catalog entries.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from gRPC or HTTP transport and Google Cloud KMS operations.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: grpcio
        target: pypi/grpcio
        version_constraint: grpcio<2.0.0,>=1.59.0
        applies_when: The gRPC client path. The remote KMS signing and decapsulation operations have separate catalog entries.
        feature: gRPC transport
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 3.19.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: pypi/google-api-core
    constraint: "[grpc]<3.0.0,>=2.28.0"
    usage: runtime
    source: https://pypi.org/pypi/google-cloud-kms/3.19.0/json
    basis: declared
  - target: pypi/google-auth
    constraint: "!=2.24.0,!=2.25.0,<3.0.0,>=2.14.1"
    usage: runtime
    source: https://pypi.org/pypi/google-cloud-kms/3.19.0/json
    basis: declared
  - target: pypi/grpc-google-iam-v1
    constraint: <1.0.0,>=0.14.2
    usage: runtime
    source: https://pypi.org/pypi/google-cloud-kms/3.19.0/json
    basis: declared
  - target: pypi/grpcio
    constraint: <2.0.0,>=1.59.0
    usage: runtime
    source: https://pypi.org/pypi/google-cloud-kms/3.19.0/json
    basis: declared
  - target: pypi/grpcio
    constraint: <2.0.0,>=1.75.1; python_version >= "3.14"
    usage: runtime
    source: https://pypi.org/pypi/google-cloud-kms/3.19.0/json
    basis: declared
  - target: pypi/proto-plus
    constraint: <2.0.0,>=1.26.1
    usage: runtime
    source: https://pypi.org/pypi/google-cloud-kms/3.19.0/json
    basis: declared
  - target: pypi/protobuf
    constraint: <8.0.0,>=6.33.5
    usage: runtime
    source: https://pypi.org/pypi/google-cloud-kms/3.19.0/json
    basis: declared
---

Check gRPC or HTTP transport and Google Cloud KMS operations for the effective algorithms.
