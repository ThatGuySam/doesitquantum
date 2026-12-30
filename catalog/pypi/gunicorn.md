---
schema_version: 3
description: Gunicorn is an HTTP application server for Python.
description_source: https://pypi.org/pypi/gunicorn/json
latest_known_version: 27.0.1
latest_known_version_source: https://pypi.org/pypi/gunicorn/json
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  phase: runtime
  reason: Gunicorn listens for HTTP requests and supports TLS through Python ssl when configured with a certificate and key.
aliases: []
registry: pypi/gunicorn
id: gunicorn
name: gunicorn
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: yes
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
summary: Gunicorn listens for HTTP requests and supports TLS through Python ssl when configured with a certificate and key.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://github.com/benoitc/gunicorn
dependencies:
  - target: pypi/coverage
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/gunicorn/27.0.1/json
    basis: declared
    phase: build
  - target: pypi/gevent
    constraint: '>=24.10.1; extra == "gevent"'
    usage: possible
    source: https://pypi.org/pypi/gunicorn/27.0.1/json
    basis: declared
  - target: pypi/gevent
    constraint: '>=24.10.1; extra == "testing"'
    usage: possible
    source: https://pypi.org/pypi/gunicorn/27.0.1/json
    basis: declared
    phase: build
  - target: pypi/gunicorn-h1c
    constraint: '>=0.6.14; extra == "fast"'
    usage: possible
    source: https://pypi.org/pypi/gunicorn/27.0.1/json
    basis: declared
  - target: pypi/h2
    constraint: '>=4.4.1; extra == "http2"'
    usage: possible
    source: https://pypi.org/pypi/gunicorn/27.0.1/json
    basis: declared
  - target: pypi/h2
    constraint: '>=4.4.1; extra == "testing"'
    usage: possible
    source: https://pypi.org/pypi/gunicorn/27.0.1/json
    basis: declared
    phase: build
  - target: pypi/httpx
    constraint: '[http2]>=0.23.0; extra == "testing"'
    usage: possible
    source: https://pypi.org/pypi/gunicorn/27.0.1/json
    basis: declared
    phase: build
  - target: pypi/inotify
    constraint: '>=0.2.10; sys_platform == "linux" and extra == "testing"'
    usage: possible
    source: https://pypi.org/pypi/gunicorn/27.0.1/json
    basis: declared
    phase: build
  - target: pypi/packaging
    constraint: ; extra == "gevent"
    usage: possible
    source: https://pypi.org/pypi/gunicorn/27.0.1/json
    basis: declared
  - target: pypi/packaging
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/gunicorn/27.0.1/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: '>=9.0.3; extra == "testing"'
    usage: possible
    source: https://pypi.org/pypi/gunicorn/27.0.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-asyncio
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/gunicorn/27.0.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/gunicorn/27.0.1/json
    basis: declared
    phase: build
  - target: pypi/setproctitle
    constraint: ; extra == "setproctitle"
    usage: possible
    source: https://pypi.org/pypi/gunicorn/27.0.1/json
    basis: declared
  - target: pypi/tornado
    constraint: '>=6.5.7; extra == "tornado"'
    usage: possible
    source: https://pypi.org/pypi/gunicorn/27.0.1/json
    basis: declared
  - target: pypi/uvloop
    constraint: '>=0.19.0; platform_python_implementation != "PyPy" and extra == "testing"'
    usage: possible
    source: https://pypi.org/pypi/gunicorn/27.0.1/json
    basis: declared
    phase: build
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/benoitc/gunicorn/27.0.1/gunicorn/sock.py
    title: Gunicorn HTTPS listener
    published: null
    accessed: 2026-12-10
    quote: ssl.create_default_context(ssl.Purpose.CLIENT_AUTH
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: Gunicorn listens for HTTP requests and supports TLS through Python ssl when configured with a certificate and key.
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
    label: Gunicorn HTTPS listener
    operation: tls
    plane: data
    applies_when: Gunicorn directly serving HTTPS with a configured certificate.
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
        version_constraint: Provider used by the cited transport path
        applies_when: Gunicorn directly serving HTTPS with a configured certificate.
        feature: Gunicorn HTTPS listener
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
        version_constraint: Provider used by the cited transport path
        applies_when: Gunicorn directly serving HTTPS with a configured certificate.
        feature: Gunicorn HTTPS listener
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

Gunicorn listens for HTTP requests and supports TLS through Python ssl when configured with a certificate and key.
