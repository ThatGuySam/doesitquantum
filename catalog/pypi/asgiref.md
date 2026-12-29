---
schema_version: 3
description: asgiref provides adapters and base classes for Python applications using ASGI.
description_source: https://pypi.org/pypi/asgiref/3.14.0/json
latest_known_version: 3.14.0
latest_known_version_source: https://pypi.org/pypi/asgiref/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The adapters translate calls and messages while the application or hosting server supplies the transport.
aliases: []
registry: pypi/asgiref
id: asgiref
name: asgiref
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/django/asgiref/3.14.0/README.rst
      title: asgiref 3.14.0 README.rst
      published: null
      accessed: 2026-12-29
      quote: |-
        writing a stateless server (as in, does not handle direct incoming sockets
        but instead consumes external streams or sockets to work out what is happening).
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/django/asgiref/3.14.0/README.rst
      title: asgiref 3.14.0 README.rst
      published: null
      accessed: 2026-12-29
      quote: |-
        writing a stateless server (as in, does not handle direct incoming sockets
        but instead consumes external streams or sockets to work out what is happening).
summary: ASGI adapters and server base classes handle messages without negotiating keys or signing data.
last_verified: 2026-12-29
confidence: primary
upstream_url: https://github.com/django/asgiref
dependencies:
  - target: pypi/mypy
    constraint: '>=1.14.0; extra == "mypy"'
    usage: possible
    source: https://pypi.org/pypi/asgiref/3.14.0/json
    basis: declared
    phase: build
    relationship: context
    scope: Optional static type checking through the mypy extra.
  - target: pypi/packaging
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/asgiref/3.14.0/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/asgiref/3.14.0/json
    basis: declared
    phase: build
    relationship: context
    scope: The asgiref test environment runs pytest with the tests extra. Pytest updates its plugin list in a separate maintenance task.
  - target: pypi/pytest-asyncio
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/asgiref/3.14.0/json
    basis: declared
    phase: build
---

ASGI adapters and server base classes handle messages without negotiating keys or signing data.

The stateless server base class consumes external streams. Review the actual server or application for its network transport.
