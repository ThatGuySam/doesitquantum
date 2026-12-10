---
schema_version: 3
description: Django is a Python web framework.
description_source: https://pypi.org/pypi/django/json
latest_known_version: 6.1.4
latest_known_version_source: https://pypi.org/pypi/django/json
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  phase: runtime
  reason: Django serves runtime HTTP applications through a WSGI or ASGI server, which can terminate TLS or sit behind a proxy.
aliases: []
registry: pypi/django
id: django
name: django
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
summary: Django serves runtime HTTP applications through a WSGI or ASGI server, which can terminate TLS or sit behind a proxy.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://github.com/django/django
dependencies:
  - target: pypi/argon2-cffi
    constraint: '>=23.1.0; extra == "argon2"'
    usage: possible
    source: https://pypi.org/pypi/django/6.1.4/json
    basis: declared
  - target: pypi/asgiref
    constraint: ">=3.9.1"
    usage: runtime
    source: https://pypi.org/pypi/django/6.1.4/json
    basis: declared
  - target: pypi/bcrypt
    constraint: '>=4.1.1; extra == "bcrypt"'
    usage: possible
    source: https://pypi.org/pypi/django/6.1.4/json
    basis: declared
  - target: pypi/sqlparse
    constraint: ">=0.5.0"
    usage: runtime
    source: https://pypi.org/pypi/django/6.1.4/json
    basis: declared
  - target: pypi/tzdata
    constraint: ; sys_platform == "win32"
    usage: runtime
    source: https://pypi.org/pypi/django/6.1.4/json
    basis: declared
---

Django serves runtime HTTP applications through a WSGI or ASGI server, which can terminate TLS or sit behind a proxy.
