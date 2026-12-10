---
schema_version: 3
description: Python client for the Prometheus monitoring system.
description_source: https://pypi.org/pypi/prometheus-client/json
latest_known_version: 0.26.0
latest_known_version_source: https://pypi.org/pypi/prometheus-client/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The package runs a metrics HTTP server and can send metrics to Pushgateway.
aliases: []
registry: pypi/prometheus-client
id: prometheus-client
name: prometheus-client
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
summary: The package runs a metrics HTTP server and can send metrics to Pushgateway.
last_verified: 2026-12-09
confidence: unverified
dependencies:
  - target: pypi/aiohttp
    constraint: ; extra == "aiohttp"
    usage: possible
    source: https://pypi.org/pypi/prometheus-client/0.26.0/json
    basis: declared
  - target: pypi/django
    constraint: ; extra == "django"
    usage: possible
    source: https://pypi.org/pypi/prometheus-client/0.26.0/json
    basis: declared
  - target: pypi/twisted
    constraint: ; extra == "twisted"
    usage: possible
    source: https://pypi.org/pypi/prometheus-client/0.26.0/json
    basis: declared
---

The package runs a metrics HTTP server and can send metrics to Pushgateway.
