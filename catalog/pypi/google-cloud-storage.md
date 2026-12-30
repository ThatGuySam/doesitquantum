---
schema_version: 3
description: Google Cloud Storage API client library.
description_source: https://pypi.org/pypi/google-cloud-storage/json
latest_known_version: 3.18.2
latest_known_version_source: https://pypi.org/pypi/google-cloud-storage/json
latest_known_version_checked: 2026-12-17
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The documented interface implements a network client, network requests, or a transport.
aliases: []
registry: pypi/google-cloud-storage
id: google-cloud-storage
name: google-cloud-storage
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The documented interface implements a network client, network requests, or a transport.
last_verified: 2026-12-09
confidence: unverified
dependencies:
  - target: pypi/black
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
    phase: build
  - target: pypi/brotli
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
    phase: build
  - target: pypi/coverage
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
    phase: build
  - target: pypi/flake8
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
    phase: build
  - target: pypi/google-api-core
    constraint: <3.0.0,>=2.27.0
    usage: runtime
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
  - target: pypi/google-api-core
    constraint: '[grpc]<3.0.0,>=2.27.0; extra == "grpc"'
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
  - target: pypi/google-auth
    constraint: <3.0.0,>=2.26.1
    usage: runtime
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
  - target: pypi/google-cloud-core
    constraint: <3.0.0,>=2.4.2
    usage: runtime
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
  - target: pypi/google-cloud-iam
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
    phase: build
  - target: pypi/google-cloud-kms
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
    phase: build
  - target: pypi/google-cloud-pubsub
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
    phase: build
  - target: pypi/google-cloud-testutils
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
    phase: build
  - target: pypi/google-crc32c
    constraint: <2.0.0,>=1.6.0
    usage: runtime
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
  - target: pypi/google-resumable-media
    constraint: <3.0.0,>=2.7.2
    usage: runtime
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
  - target: pypi/grpc-google-iam-v1
    constraint: <1.0.0,>=0.14.2; extra == "grpc"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
  - target: pypi/grpcio
    constraint: <2.0.0,>=1.59.0; extra == "grpc"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
  - target: pypi/grpcio
    constraint: <2.0.0,>=1.75.1; python_version >= "3.14" and extra == "grpc"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
  - target: pypi/grpcio-status
    constraint: <2.0.0,>=1.59.0; extra == "grpc"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
  - target: pypi/grpcio-status
    constraint: <2.0.0,>=1.75.1; python_version >= "3.14" and extra == "grpc"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
  - target: pypi/mock
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
    phase: build
  - target: pypi/numpy
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
    phase: build
  - target: pypi/opentelemetry-api
    constraint: <2.0.0,>=1.1.0; extra == "tracing"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
  - target: pypi/opentelemetry-sdk
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
    phase: build
  - target: pypi/proto-plus
    constraint: <2.0.0,>=1.26.1; extra == "grpc"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
  - target: pypi/protobuf
    constraint: <8.0.0,>=6.33.5; extra == "grpc"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
  - target: pypi/protobuf
    constraint: <8.0.0,>=6.33.5; extra == "protobuf"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
  - target: pypi/psutil
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
    phase: build
  - target: pypi/py-cpuinfo
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
    phase: build
  - target: pypi/pyopenssl
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
    phase: build
  - target: pypi/pytest-asyncio
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
    phase: build
  - target: pypi/pytest-benchmark
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
    phase: build
  - target: pypi/pytest-rerunfailures
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
    phase: build
  - target: pypi/pytest-xdist
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
    phase: build
  - target: pypi/pyyaml
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
    phase: build
  - target: pypi/requests
    constraint: <3.0.0,>=2.22.0
    usage: runtime
    source: https://pypi.org/pypi/google-cloud-storage/3.18.2/json
    basis: declared
---

The documented interface implements a network client, network requests, or a transport.
