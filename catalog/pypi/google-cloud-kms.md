---
schema_version: 3
description: Google Cloud Kms API client library.
description_source: https://pypi.org/pypi/google-cloud-kms/json
latest_known_version: 3.19.0
latest_known_version_source: https://pypi.org/pypi/google-cloud-kms/json
latest_known_version_checked: 2026-12-20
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
  status: unknown
  since_version: null
  algorithm: null
  note: The 3.19.0 Python client selects gRPC by default and also supports REST. The installed gRPC or HTTPS provider and the endpoint's negotiated group are needed for a TLS verdict. Remote KMS decapsulation is a separate operation. The 3.19.0 API lists ML-KEM-768, ML-KEM-1024 and X-Wing.
  sources:
    - id: search-key-exchange-1
      url: https://raw.githubusercontent.com/googleapis/google-cloud-python/google-cloud-kms-v3.19.0/packages/google-cloud-kms/google/cloud/kms_v1/services/key_management_service/client.py
      title: Cloud KMS Python 3.19.0 transport registry
      published: null
      accessed: 2026-12-11
      quote: _transport_registry["grpc"] = KeyManagementServiceGrpcTransport
    - id: search-key-exchange-2
      url: https://raw.githubusercontent.com/googleapis/google-cloud-python/google-cloud-kms-v3.19.0/packages/google-cloud-kms/google/cloud/kms_v1/services/key_management_service/client.py
      title: Cloud KMS Python 3.19.0 transport selection
      published: null
      accessed: 2026-12-11
      quote: return next(iter(cls._transport_registry.values()))
    - url: https://raw.githubusercontent.com/googleapis/google-cloud-python/google-cloud-kms-v3.19.0/packages/google-cloud-kms/google/cloud/kms_v1/types/resources.py
      title: Cloud KMS Python 3.19.0 key encapsulation algorithms
      published: null
      accessed: 2026-12-20
      quote: "ML_KEM_768 (47): ML-KEM-768 (FIPS 203) ML_KEM_1024 (48): ML-KEM-1024 (FIPS 203) KEM_XWING (63): X-Wing hybrid KEM combining ML-KEM-768 with X25519"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The Python client selects gRPC by default and also supports REST. TLS peer signatures depend on the installed transport and service certificate. The remote AsymmetricSign API is a separate operation. The API lists ML-DSA-44, ML-DSA-65 and ML-DSA-87 for signing.
  sources:
    - id: search-signatures-1
      url: https://raw.githubusercontent.com/googleapis/google-cloud-python/google-cloud-kms-v3.19.0/packages/google-cloud-kms/google/cloud/kms_v1/services/key_management_service/client.py
      title: Cloud KMS Python 3.19.0 transport registry
      published: null
      accessed: 2026-12-11
      quote: _transport_registry["grpc"] = KeyManagementServiceGrpcTransport
    - id: search-signatures-2
      url: https://raw.githubusercontent.com/googleapis/google-cloud-python/google-cloud-kms-v3.19.0/packages/google-cloud-kms/google/cloud/kms_v1/services/key_management_service/client.py
      title: Cloud KMS Python 3.19.0 transport selection
      published: null
      accessed: 2026-12-11
      quote: return next(iter(cls._transport_registry.values()))
    - url: https://raw.githubusercontent.com/googleapis/google-cloud-python/google-cloud-kms-v3.19.0/packages/google-cloud-kms/google/cloud/kms_v1/types/resources.py
      title: Cloud KMS Python 3.19.0 ML-DSA-44 identifier
      published: null
      accessed: 2026-12-20
      quote: "PQ_SIGN_ML_DSA_44 = 68"
    - url: https://raw.githubusercontent.com/googleapis/google-cloud-python/google-cloud-kms-v3.19.0/packages/google-cloud-kms/google/cloud/kms_v1/types/resources.py
      title: Cloud KMS Python 3.19.0 ML-DSA-65 identifier
      published: null
      accessed: 2026-12-20
      quote: "PQ_SIGN_ML_DSA_65 = 56"
    - url: https://raw.githubusercontent.com/googleapis/google-cloud-python/google-cloud-kms-v3.19.0/packages/google-cloud-kms/google/cloud/kms_v1/types/resources.py
      title: Cloud KMS Python 3.19.0 ML-DSA-87 identifier
      published: null
      accessed: 2026-12-20
      quote: "PQ_SIGN_ML_DSA_87 = 69"
summary: Google Cloud KMS for Python 3.19.0 defaults to gRPC and also supports REST. The package version alone cannot establish either transport’s post-quantum capabilities.
last_verified: "2026-12-20"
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
        source_refs:
          - search-key-exchange-1
          - search-key-exchange-2
        note: The 3.19.0 Python client selects gRPC by default and also supports REST. The installed gRPC or HTTPS provider and the endpoint's negotiated group are needed for a TLS verdict. Remote KMS decapsulation is a separate operation. The 3.19.0 API lists ML-KEM-768, ML-KEM-1024 and X-Wing.
        status: unknown
      - role: client
        capability: signatures
        source_refs:
          - search-signatures-1
          - search-signatures-2
        note: The Python client selects gRPC by default and also supports REST. TLS peer signatures depend on the installed transport and service certificate. The remote AsymmetricSign API is a separate operation. The API lists ML-DSA-44, ML-DSA-65 and ML-DSA-87 for signing.
        status: unknown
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
    usage: possible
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

Google Cloud KMS for Python 3.19.0 defaults to gRPC and also supports REST. The package version alone cannot establish either transport’s post-quantum capabilities.
