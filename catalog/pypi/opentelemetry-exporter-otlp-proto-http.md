---
schema_version: 3
description: OpenTelemetry Collector Protobuf over HTTP Exporter.
description_source: https://pypi.org/pypi/opentelemetry-exporter-otlp-proto-http/json
latest_known_version: 1.46.1
latest_known_version_source: https://pypi.org/pypi/opentelemetry-exporter-otlp-proto-http/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares requests, a networking dependency that can perform requests when used.
aliases: []
registry: pypi/opentelemetry-exporter-otlp-proto-http
id: opentelemetry-exporter-otlp-proto-http
name: opentelemetry-exporter-otlp-proto-http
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
summary: The manifest declares requests, a networking dependency that can perform requests when used.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/open-telemetry/opentelemetry-python
dependencies:
  - target: pypi/googleapis-common-protos
    constraint: ~=1.52
    usage: runtime
    source: https://pypi.org/pypi/opentelemetry-exporter-otlp-proto-http/1.46.1/json
    basis: declared
  - target: pypi/opentelemetry-api
    constraint: ~=1.15
    usage: runtime
    source: https://pypi.org/pypi/opentelemetry-exporter-otlp-proto-http/1.46.1/json
    basis: declared
  - target: pypi/opentelemetry-exporter-credential-provider-gcp
    constraint: '>=0.59b0; extra == "gcp-auth"'
    usage: possible
    source: https://pypi.org/pypi/opentelemetry-exporter-otlp-proto-http/1.46.1/json
    basis: declared
  - target: pypi/opentelemetry-exporter-http-transport
    constraint: "[requests]==0.67b1"
    usage: runtime
    source: https://pypi.org/pypi/opentelemetry-exporter-otlp-proto-http/1.46.1/json
    basis: declared
  - target: pypi/opentelemetry-exporter-http-transport
    constraint: '[requests]==0.67b1; extra == "requests"'
    usage: possible
    source: https://pypi.org/pypi/opentelemetry-exporter-otlp-proto-http/1.46.1/json
    basis: declared
  - target: pypi/opentelemetry-exporter-otlp-common
    constraint: ==0.67b1
    usage: runtime
    source: https://pypi.org/pypi/opentelemetry-exporter-otlp-proto-http/1.46.1/json
    basis: declared
  - target: pypi/opentelemetry-exporter-otlp-proto-common
    constraint: ==1.46.1
    usage: runtime
    source: https://pypi.org/pypi/opentelemetry-exporter-otlp-proto-http/1.46.1/json
    basis: declared
  - target: pypi/opentelemetry-proto
    constraint: ==1.46.1
    usage: runtime
    source: https://pypi.org/pypi/opentelemetry-exporter-otlp-proto-http/1.46.1/json
    basis: declared
  - target: pypi/opentelemetry-sdk
    constraint: ~=1.46.1
    usage: runtime
    source: https://pypi.org/pypi/opentelemetry-exporter-otlp-proto-http/1.46.1/json
    basis: declared
  - target: pypi/requests
    constraint: ~=2.7
    usage: runtime
    source: https://pypi.org/pypi/opentelemetry-exporter-otlp-proto-http/1.46.1/json
    basis: declared
  - target: pypi/requests
    constraint: ~=2.7; extra == "requests"
    usage: possible
    source: https://pypi.org/pypi/opentelemetry-exporter-otlp-proto-http/1.46.1/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: ">=4.5.0"
    usage: runtime
    source: https://pypi.org/pypi/opentelemetry-exporter-otlp-proto-http/1.46.1/json
    basis: declared
---

The manifest declares requests, a networking dependency that can perform requests when used.
