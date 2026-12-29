---
schema_version: 3
description: Pytest support for asyncio.
description_source: https://pypi.org/pypi/pytest-asyncio/json
latest_known_version: 1.5.0
latest_known_version_source: https://pypi.org/pypi/pytest-asyncio/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Pytest plugin for running asyncio tests; test tooling.
aliases: []
registry: pypi/pytest-asyncio
id: pytest-asyncio
name: pytest-asyncio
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
  sources: []
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Pytest plugin for running asyncio tests; test tooling.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/pytest-dev/pytest-asyncio
dependencies:
  - target: pypi/backports-asyncio-runner
    constraint: <2,>=1.1; python_version < "3.11"
    usage: possible
    source: https://pypi.org/pypi/pytest-asyncio/1.5.0/json
    basis: declared
  - target: pypi/coverage
    constraint: '>=6.2; extra == "testing"'
    usage: possible
    source: https://pypi.org/pypi/pytest-asyncio/1.5.0/json
    basis: declared
    phase: build
  - target: pypi/hypothesis
    constraint: '>=5.7.1; extra == "testing"'
    usage: possible
    source: https://pypi.org/pypi/pytest-asyncio/1.5.0/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: ">=8.4"
    usage: runtime
    source: https://pypi.org/pypi/pytest-asyncio/1.5.0/json
    basis: declared
    relationship: context
    phase: build
    scope: The pytest-asyncio plugin uses pytest hooks to collect and run asynchronous tests. Pytest updates its plugin list in a separate maintenance task.
  - target: pypi/sphinx
    constraint: '>=5.3; extra == "docs"'
    usage: possible
    source: https://pypi.org/pypi/pytest-asyncio/1.5.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx-rtd-theme
    constraint: '>=1; extra == "docs"'
    usage: possible
    source: https://pypi.org/pypi/pytest-asyncio/1.5.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx-tabs
    constraint: '>=3.5; extra == "docs"'
    usage: possible
    source: https://pypi.org/pypi/pytest-asyncio/1.5.0/json
    basis: declared
    phase: build
  - target: pypi/typing-extensions
    constraint: '>=4.12; python_version < "3.13"'
    usage: possible
    source: https://pypi.org/pypi/pytest-asyncio/1.5.0/json
    basis: declared
---

Pytest plugin for running asyncio tests; test tooling.
