---
schema_version: 3
description: Microsoft Azure Core Library for Python.
description_source: https://pypi.org/pypi/azure-core/json
latest_known_version: 1.41.0
latest_known_version_source: https://pypi.org/pypi/azure-core/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares requests, a networking dependency that can perform requests when used.
aliases: []
registry: pypi/azure-core
id: azure-core
name: azure-core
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
upstream_url: https://github.com/Azure/azure-sdk-for-python/tree/main/sdk/core/azure-core
dependencies:
  - target: pypi/aiohttp
    constraint: '>=3.0; extra == "aio"'
    usage: possible
    source: https://pypi.org/pypi/azure-core/1.41.0/json
    basis: declared
  - target: pypi/opentelemetry-api
    constraint: ~=1.26; extra == "tracing"
    usage: possible
    source: https://pypi.org/pypi/azure-core/1.41.0/json
    basis: declared
  - target: pypi/requests
    constraint: ">=2.21.0"
    usage: runtime
    source: https://pypi.org/pypi/azure-core/1.41.0/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: ">=4.6.0"
    usage: runtime
    source: https://pypi.org/pypi/azure-core/1.41.0/json
    basis: declared
---

The manifest declares requests, a networking dependency that can perform requests when used.
