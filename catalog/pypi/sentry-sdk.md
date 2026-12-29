---
schema_version: 3
description: The Sentry SDK for Python reports application errors and performance data to Sentry.
description_source: https://pypi.org/pypi/sentry-sdk/3.1.0/json
latest_known_version: 3.1.0
latest_known_version_source: https://pypi.org/pypi/sentry-sdk/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The synchronous HTTP transport submits monitoring data to the configured Sentry endpoint.
aliases: []
registry: pypi/sentry-sdk
id: sentry-sdk
name: Sentry SDK for Python
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The HTTP client and configured ingestion endpoint determine the key exchange for HTTPS.
  sources:
    - url: https://raw.githubusercontent.com/getsentry/sentry-python/3.1.0/sentry_sdk/transport.py
      title: Sentry SDK for Python 3.1.0 sentry_sdk/transport.py
      published: null
      accessed: 2026-12-29
      quote: The base HTTP transport (synchronous).
    - url: https://raw.githubusercontent.com/getsentry/sentry-python/3.1.0/sentry_sdk/transport.py
      title: Sentry SDK for Python 3.1.0 sentry_sdk/transport.py
      published: null
      accessed: 2026-12-29
      quote: return urllib3.PoolManager(**opts)
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The ingestion endpoint and any configured proxy determine the certificate chain seen by the client.
  sources:
    - url: https://raw.githubusercontent.com/getsentry/sentry-python/3.1.0/sentry_sdk/transport.py
      title: Sentry SDK for Python 3.1.0 sentry_sdk/transport.py
      published: null
      accessed: 2026-12-29
      quote: The base HTTP transport (synchronous).
    - url: https://raw.githubusercontent.com/getsentry/sentry-python/3.1.0/sentry_sdk/transport.py
      title: Sentry SDK for Python 3.1.0 sentry_sdk/transport.py
      published: null
      accessed: 2026-12-29
      quote: return urllib3.PoolManager(**opts)
summary: The SDK can send events over HTTPS. Key exchange and certificate signatures depend on the configured transport and endpoint.
last_verified: 2026-12-29
confidence: unverified
upstream_url: https://github.com/getsentry/sentry-python
dependencies:
  - target: pypi/asttokens
    constraint: ; extra == "pure-eval"
    usage: possible
    source: https://pypi.org/pypi/sentry-sdk/3.1.0/json
    basis: declared
  - target: pypi/blinker
    constraint: '>=1.1; extra == "flask"'
    usage: possible
    source: https://pypi.org/pypi/sentry-sdk/3.1.0/json
    basis: declared
  - target: pypi/blinker
    constraint: '>=1.1; extra == "quart"'
    usage: possible
    source: https://pypi.org/pypi/sentry-sdk/3.1.0/json
    basis: declared
  - target: pypi/certifi
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/sentry-sdk/3.1.0/json
    basis: declared
  - target: pypi/executing
    constraint: ; extra == "pure-eval"
    usage: possible
    source: https://pypi.org/pypi/sentry-sdk/3.1.0/json
    basis: declared
  - target: pypi/flask
    constraint: ; extra == "flask"
    usage: possible
    source: https://pypi.org/pypi/sentry-sdk/3.1.0/json
    basis: declared
  - target: pypi/grpcio
    constraint: '>=1.21.1; extra == "grpcio"'
    usage: possible
    source: https://pypi.org/pypi/sentry-sdk/3.1.0/json
    basis: declared
  - target: pypi/httpcore
    constraint: '[asyncio]==1.*; extra == "asyncio"'
    usage: possible
    source: https://pypi.org/pypi/sentry-sdk/3.1.0/json
    basis: declared
  - target: pypi/httpcore
    constraint: '[http2]==1.*; extra == "http2"'
    usage: possible
    source: https://pypi.org/pypi/sentry-sdk/3.1.0/json
    basis: declared
  - target: pypi/markupsafe
    constraint: ; extra == "flask"
    usage: possible
    source: https://pypi.org/pypi/sentry-sdk/3.1.0/json
    basis: declared
  - target: pypi/opentelemetry-distro
    constraint: '[otlp]>=0.35b0; extra == "opentelemetry-otlp"'
    usage: possible
    source: https://pypi.org/pypi/sentry-sdk/3.1.0/json
    basis: declared
  - target: pypi/protobuf
    constraint: '>=3.8.0; extra == "grpcio"'
    usage: possible
    source: https://pypi.org/pypi/sentry-sdk/3.1.0/json
    basis: declared
  - target: pypi/pure-eval
    constraint: ; extra == "pure-eval"
    usage: possible
    source: https://pypi.org/pypi/sentry-sdk/3.1.0/json
    basis: declared
  - target: pypi/quart
    constraint: ; extra == "quart"
    usage: possible
    source: https://pypi.org/pypi/sentry-sdk/3.1.0/json
    basis: declared
  - target: pypi/urllib3
    constraint: ">=1.26.11"
    usage: runtime
    source: https://pypi.org/pypi/sentry-sdk/3.1.0/json
    basis: declared
---

The SDK can send events over HTTPS. Key exchange and certificate signatures depend on the configured transport and endpoint.

The synchronous HTTP transport uses urllib3. This assessment excludes custom transports.
