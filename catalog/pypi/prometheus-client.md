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
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/prometheus/client_python/v0.26.0/prometheus_client/exposition.py
    title: Prometheus metrics TLS listener
    published: null
    accessed: 2026-12-10
    quote: ssl_cxt = ssl.SSLContext(protocol=protocol)
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: The package runs a metrics HTTP server and can send metrics to Pushgateway.
    roles:
      - server
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: server
        capability: key_exchange
        status: unknown
        source_refs: []
      - role: server
        capability: signatures
        status: unknown
        source_refs: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: Prometheus metrics TLS listener
    operation: tls
    plane: data
    applies_when: The built-in metrics server configured to use HTTPS with a certificate.
    roles:
      - server
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: server
        capability: key_exchange
        group: transport
        target: runtime/python
        version_constraint: CPython ssl and linked TLS library
        applies_when: The built-in metrics server configured to use HTTPS with a certificate.
        feature: Prometheus metrics TLS listener
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: server
        capability: signatures
        group: transport
        target: runtime/python
        version_constraint: CPython ssl and linked TLS library
        applies_when: The built-in metrics server configured to use HTTPS with a certificate.
        feature: Prometheus metrics TLS listener
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

The package runs a metrics HTTP server and can send metrics to Pushgateway.
