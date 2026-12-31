---
schema_version: 3
description: Microsoft Azure Core Library for Python.
description_source: https://pypi.org/pypi/azure-core/json
latest_known_version: 1.41.0
latest_known_version_source: https://pypi.org/pypi/azure-core/json
latest_known_version_checked: 2026-12-31
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: Azure Core’s Requests transport passes the certificate verification setting to the HTTP session.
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
  note: "RequestsTransport sends HTTP requests through its session."
  sources:
    - url: https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-core_1.41.0/sdk/core/azure-core/azure/core/pipeline/transport/_requests_basic.py
      title: Azure Core 1.41.0 Requests transport
      published: null
      accessed: 2026-12-31
      quote: "response = self.session.request("
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: "RequestsTransport passes the connection_verify override or the configured verification setting to Requests."
  sources:
    - url: https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-core_1.41.0/sdk/core/azure-core/azure/core/pipeline/transport/_requests_basic.py
      title: Azure Core 1.41.0 verification options
      published: null
      accessed: 2026-12-31
      quote: "verify=kwargs.pop(\"connection_verify\", self.connection_config.verify),"
summary: Azure Core’s Requests transport passes the certificate verification setting to the HTTP session.
last_verified: 2026-12-31
confidence: primary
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

Azure Core’s Requests transport passes the certificate verification setting to the HTTP session.
