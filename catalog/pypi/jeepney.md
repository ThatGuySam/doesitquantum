---
schema_version: 3
description: Jeepney implements D-Bus messaging and event loop integrations for Python.
description_source: https://pypi.org/pypi/jeepney/0.9.0/json
latest_known_version: 0.9.0
latest_known_version_source: https://pypi.org/pypi/jeepney/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: local-only
  reason: The packaged D-Bus connection helper supports local Unix sockets.
aliases: []
registry: pypi/jeepney
id: jeepney
name: Jeepney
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
    - url: https://pypi.org/pypi/jeepney/0.9.0/json
      title: Jeepney 0.9.0 release description
      published: null
      accessed: 2026-12-28
      quote: D-Bus is an inter-process communication system, mainly used in Linux.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/jeepney/0.9.0/json
      title: Jeepney 0.9.0 release description
      published: null
      accessed: 2026-12-28
      quote: D-Bus is an inter-process communication system, mainly used in Linux.
summary: The Unix socket transport for local D-Bus messages performs neither key exchange nor digital signing.
last_verified: 2026-12-29
confidence: primary
upstream_url: https://gitlab.com/takluyver/jeepney
dependencies:
  - target: pypi/async-timeout
    constraint: ; extra == "test" and python_version < "3.11"
    usage: possible
    source: https://pypi.org/pypi/jeepney/0.9.0/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/jeepney/0.9.0/json
    basis: declared
    phase: build
    relationship: context
    scope: Jeepney uses pytest.raises to check how its D-Bus address parser handles unsupported addresses. Pytest updates its plugin list in a separate maintenance task.
  - target: pypi/pytest-asyncio
    constraint: '>=0.17; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/jeepney/0.9.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-trio
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/jeepney/0.9.0/json
    basis: declared
    phase: build
  - target: pypi/testpath
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/jeepney/0.9.0/json
    basis: declared
    phase: build
  - target: pypi/trio
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/jeepney/0.9.0/json
    basis: declared
    phase: build
  - target: pypi/trio
    constraint: ; extra == "trio"
    usage: possible
    source: https://pypi.org/pypi/jeepney/0.9.0/json
    basis: declared
---

The Unix socket transport for local D-Bus messages performs neither key exchange nor digital signing.

The [0.9.0 release archive](https://files.pythonhosted.org/packages/7b/6f/357efd7602486741aa73ffc0617fb310a29b588ed0fd69c2399acbb85b0c/jeepney-0.9.0.tar.gz) lists `SUPPORTED_TRANSPORTS = ('unix',)` in `jeepney/bus.py`. This entry covers the packaged D-Bus connection helpers.
