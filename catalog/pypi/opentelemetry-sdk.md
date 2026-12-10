---
schema_version: 3
description: OpenTelemetry Python SDK.
description_source: https://pypi.org/pypi/opentelemetry-sdk/json
latest_known_version: 1.46.1
latest_known_version_source: https://pypi.org/pypi/opentelemetry-sdk/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: In-process tracing/metrics SDK; network export lives in separate exporter packages (otlp-proto-http/grpc).
aliases: []
registry: pypi/opentelemetry-sdk
id: opentelemetry-sdk
name: opentelemetry-sdk
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: In-process tracing/metrics SDK; network export lives in separate exporter packages (otlp-proto-http/grpc).
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/open-telemetry/opentelemetry-python
dependencies:
  - target: pypi/opentelemetry-api
    constraint: ==1.46.1
    usage: runtime
    source: https://pypi.org/pypi/opentelemetry-sdk/1.46.1/json
    basis: declared
  - target: pypi/opentelemetry-configuration
    constraint: ==0.67b1; extra == "file-configuration"
    usage: possible
    source: https://pypi.org/pypi/opentelemetry-sdk/1.46.1/json
    basis: declared
  - target: pypi/opentelemetry-semantic-conventions
    constraint: ==0.67b1
    usage: runtime
    source: https://pypi.org/pypi/opentelemetry-sdk/1.46.1/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: ">=4.5.0"
    usage: runtime
    source: https://pypi.org/pypi/opentelemetry-sdk/1.46.1/json
    basis: declared
---

In-process tracing/metrics SDK; network export lives in separate exporter packages (otlp-proto-http/grpc).
