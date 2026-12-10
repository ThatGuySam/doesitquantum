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
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The framework can serve HTTP requests through its Werkzeug development server.
last_verified: 2026-12-09
confidence: unverified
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
    usage: runtime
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
---

The framework can serve HTTP requests through its Werkzeug development server.
