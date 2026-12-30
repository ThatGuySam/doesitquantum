---
schema_version: 3
description: Google API client core library.
description_source: https://pypi.org/pypi/google-api-core/json
latest_known_version: 2.46.2
latest_known_version_source: https://pypi.org/pypi/google-api-core/json
latest_known_version_checked: 2026-12-16
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The documented interface implements a network client, network requests, or a transport.
aliases: []
registry: pypi/google-api-core
id: google-api-core
name: google-api-core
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
  sources:
    - url: https://pypi.org/pypi/google-api-core/2.46.2/json
      title: "Google API Core 2.46.2 registry record"
      published: null
      accessed: "2026-12-19"
      quote: "\"version\":\"2.46.2\""

signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The documented interface implements a network client, network requests, or a transport.
last_verified: 2026-12-19
confidence: unverified
upstream_url: https://github.com/googleapis/google-cloud-python
dependencies:
  - target: pypi/aiohttp
    constraint: '>=3.13.4; extra == "async-rest"'
    usage: possible
    source: https://pypi.org/pypi/google-api-core/2.46.2/json
    basis: declared
  - target: pypi/google-auth
    constraint: <3.0.0,>=2.14.1
    usage: runtime
    source: https://pypi.org/pypi/google-api-core/2.46.2/json
    basis: declared
  - target: pypi/google-auth
    constraint: '[aiohttp]<3.0.0,>=2.14.1; extra == "async-rest"'
    usage: possible
    source: https://pypi.org/pypi/google-api-core/2.46.2/json
    basis: declared
  - target: pypi/googleapis-common-protos
    constraint: <2.0.0,>=1.69.2
    usage: runtime
    source: https://pypi.org/pypi/google-api-core/2.46.2/json
    basis: declared
  - target: pypi/grpcio
    constraint: <2.0.0,>=1.59.0; extra == "grpc"
    usage: possible
    source: https://pypi.org/pypi/google-api-core/2.46.2/json
    basis: declared
  - target: pypi/grpcio
    constraint: <2.0.0,>=1.75.1; python_version >= "3.14" and extra == "grpc"
    usage: possible
    source: https://pypi.org/pypi/google-api-core/2.46.2/json
    basis: declared
  - target: pypi/grpcio-status
    constraint: <2.0.0,>=1.59.0; extra == "grpc"
    usage: possible
    source: https://pypi.org/pypi/google-api-core/2.46.2/json
    basis: declared
  - target: pypi/grpcio-status
    constraint: <2.0.0,>=1.75.1; python_version >= "3.14" and extra == "grpc"
    usage: possible
    source: https://pypi.org/pypi/google-api-core/2.46.2/json
    basis: declared
  - target: pypi/opentelemetry-api
    constraint: <2.0.0,>=1.44.0
    usage: runtime
    source: https://pypi.org/pypi/google-api-core/2.46.2/json
    basis: declared
  - target: pypi/opentelemetry-instrumentation-grpc
    constraint: <1.0.0,>=0.65b0; extra == "tracing"
    usage: possible
    source: https://pypi.org/pypi/google-api-core/2.46.2/json
    basis: declared
  - target: pypi/opentelemetry-sdk
    constraint: <2.0.0,>=1.44.0; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-api-core/2.46.2/json
    basis: declared
    phase: build
  - target: pypi/proto-plus
    constraint: <2.0.0,>=1.26.1
    usage: runtime
    source: https://pypi.org/pypi/google-api-core/2.46.2/json
    basis: declared
  - target: pypi/protobuf
    constraint: <8.0.0,>=6.33.5
    usage: runtime
    source: https://pypi.org/pypi/google-api-core/2.46.2/json
    basis: declared
  - target: pypi/requests
    constraint: <3.0.0,>=2.33.0
    usage: runtime
    source: https://pypi.org/pypi/google-api-core/2.46.2/json
    basis: declared
statement_hosts:
  - raw.githubusercontent.com/googleapis
statements:
  - url: https://raw.githubusercontent.com/googleapis/google-cloud-python/google-api-core-v2.46.2/packages/google-api-core/google/api_core/_python_package_support.py
    title: Google API Core plans to require grpcio 1.83.0 in April 2027
    publisher: Google
    kind: roadmap
    published: null
    accessed: 2026-12-19
    quote: "Support for non-PQC environments is deprecated. In April 2027, \"\n    \"Google Cloud Python packages will raise their minimum requirements \"\n    \"(including google-api-core, grpcio, and grpcio-status) to enforce grpcio >= 1.83.0."
---

The documented interface implements a network client, network requests, or a transport.

Google API Core 2.46.2 warns that Google Cloud Python packages will require grpcio 1.83.0 or later in April 2027. The warning does not say which algorithms a connection negotiates today.

## Official statements

- [Google API Core plans to require grpcio 1.83.0 in April 2027](<https://raw.githubusercontent.com/googleapis/google-cloud-python/google-api-core-v2.46.2/packages/google-api-core/google/api_core/_python_package_support.py>) · read 2026-12-19
