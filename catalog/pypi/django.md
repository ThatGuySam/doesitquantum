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
    usage: possible
    source: https://pypi.org/pypi/django/6.1.4/json
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/django/django/6.1.4/django/core/mail/backends/smtp.py
    title: Django SMTP TLS client
    published: null
    accessed: 2026-12-10
    quote: ssl.create_default_context()
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: Django serves runtime HTTP applications through a WSGI or ASGI server, which can terminate TLS or sit behind a proxy.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs: []
      - role: client
        capability: signatures
        status: unknown
        source_refs: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: Django SMTP TLS client
    operation: tls
    plane: data
    applies_when: SMTP with TLS or STARTTLS enabled in Django’s built-in SMTP backend.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: runtime/python
        version_constraint: CPython smtplib and ssl
        applies_when: SMTP with TLS or STARTTLS enabled in Django’s built-in SMTP backend.
        feature: Django SMTP TLS client
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: runtime/python
        version_constraint: CPython smtplib and ssl
        applies_when: SMTP with TLS or STARTTLS enabled in Django’s built-in SMTP backend.
        feature: Django SMTP TLS client
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

Django serves runtime HTTP applications through a WSGI or ASGI server, which can terminate TLS or sit behind a proxy.
