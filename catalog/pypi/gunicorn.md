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
  - target: pypi/httpx
    constraint: '[http2]>=0.23.0; extra == "testing"'
    usage: possible
    source: https://pypi.org/pypi/gunicorn/27.0.1/json
    basis: declared
  - target: pypi/inotify
    constraint: '>=0.2.10; sys_platform == "linux" and extra == "testing"'
    usage: possible
    source: https://pypi.org/pypi/gunicorn/27.0.1/json
    basis: declared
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
  - target: pypi/pytest
    constraint: '>=9.0.3; extra == "testing"'
    usage: possible
    source: https://pypi.org/pypi/gunicorn/27.0.1/json
    basis: declared
  - target: pypi/pytest-asyncio
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/gunicorn/27.0.1/json
    basis: declared
  - target: pypi/pytest-cov
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/gunicorn/27.0.1/json
    basis: declared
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
---

Gunicorn listens for HTTP requests and supports TLS through Python ssl when configured with a certificate and key.
