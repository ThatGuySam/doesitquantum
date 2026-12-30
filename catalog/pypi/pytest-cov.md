---
schema_version: 3
description: Pytest plugin for measuring coverage.
description_source: https://pypi.org/pypi/pytest-cov/json
latest_known_version: 7.1.0
latest_known_version_source: https://pypi.org/pypi/pytest-cov/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Pytest coverage plugin; test tooling.
aliases: []
registry: pypi/pytest-cov
id: pytest-cov
name: pytest-cov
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
summary: Pytest coverage plugin; test tooling.
last_verified: 2026-12-09
confidence: unverified
dependencies:
  - target: pypi/coverage
    constraint: "[toml]>=7.10.6"
    usage: runtime
    source: https://pypi.org/pypi/pytest-cov/7.1.0/json
    basis: declared
  - target: pypi/pluggy
    constraint: ">=1.2"
    usage: runtime
    source: https://pypi.org/pypi/pytest-cov/7.1.0/json
    basis: declared
  - target: pypi/process-tests
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/pytest-cov/7.1.0/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: ">=7"
    usage: runtime
    source: https://pypi.org/pypi/pytest-cov/7.1.0/json
    basis: declared
    phase: build
    relationship: context
    scope: The pytest-cov plugin hooks into the pytest run loop to finish coverage collection. Pytest updates its plugin list in a separate maintenance task.
  - target: pypi/pytest-xdist
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/pytest-cov/7.1.0/json
    basis: declared
    phase: build
  - target: pypi/virtualenv
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/pytest-cov/7.1.0/json
    basis: declared
    phase: build
---

Pytest coverage plugin; test tooling.
