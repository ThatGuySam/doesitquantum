---
schema_version: 3
description: A simple framework for building complex web applications.
description_source: https://pypi.org/pypi/flask/json
latest_known_version: 3.1.3
latest_known_version_source: https://pypi.org/pypi/flask/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The framework can serve HTTP requests through its Werkzeug development server.
aliases: []
registry: pypi/flask
id: flask
name: flask
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: "The development command passes the certificate option to Werkzeug as the SSL context."
  sources:
    - url: https://raw.githubusercontent.com/pallets/flask/3.1.3/src/flask/cli.py
      title: "Flask 3.1.3 development server command"
      published: null
      accessed: 2026-12-28
      quote: "ssl_context=cert,"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The framework can serve HTTP requests through its Werkzeug development server.
last_verified: 2026-12-28
confidence: primary
upstream_url: https://github.com/pallets/flask/
dependencies:
  - target: pypi/asgiref
    constraint: '>=3.2; extra == "async"'
    usage: possible
    source: https://pypi.org/pypi/flask/3.1.3/json
    basis: declared
  - target: pypi/blinker
    constraint: ">=1.9.0"
    usage: runtime
    source: https://pypi.org/pypi/flask/3.1.3/json
    basis: declared
  - target: pypi/click
    constraint: ">=8.1.3"
    usage: runtime
    source: https://pypi.org/pypi/flask/3.1.3/json
    basis: declared
  - target: pypi/importlib-metadata
    constraint: '>=3.6.0; python_version < "3.10"'
    usage: possible
    source: https://pypi.org/pypi/flask/3.1.3/json
    basis: declared
  - target: pypi/itsdangerous
    constraint: ">=2.2.0"
    usage: runtime
    source: https://pypi.org/pypi/flask/3.1.3/json
    basis: declared
  - target: pypi/jinja2
    constraint: ">=3.1.2"
    usage: runtime
    source: https://pypi.org/pypi/flask/3.1.3/json
    basis: declared
  - target: pypi/markupsafe
    constraint: ">=2.1.1"
    usage: runtime
    source: https://pypi.org/pypi/flask/3.1.3/json
    basis: declared
  - target: pypi/python-dotenv
    constraint: ; extra == "dotenv"
    usage: possible
    source: https://pypi.org/pypi/flask/3.1.3/json
    basis: declared
  - target: pypi/werkzeug
    constraint: ">=3.1.0"
    usage: runtime
    source: https://pypi.org/pypi/flask/3.1.3/json
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/pallets/flask/3.1.3/src/flask/app.py
    title: Flask development server
    published: null
    accessed: 2026-12-10
    quote: run_simple(t.cast(str, host), port, self, **options)
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: The framework can serve HTTP requests through its Werkzeug development server.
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
    label: Flask development server
    operation: tls
    plane: data
    applies_when: HTTPS when Flask.run passes an explicit ssl_context to the Werkzeug development server.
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
        target: pypi/werkzeug
        version_constraint: Installed Werkzeug with SSL context support
        applies_when: HTTPS when Flask.run passes an explicit ssl_context to the Werkzeug development server.
        feature: Flask development server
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
        target: pypi/werkzeug
        version_constraint: Installed Werkzeug with SSL context support
        applies_when: HTTPS when Flask.run passes an explicit ssl_context to the Werkzeug development server.
        feature: Flask development server
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

The framework can serve HTTP requests through its Werkzeug development server.
