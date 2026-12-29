---
schema_version: 3
description: pytest-timeout limits how long individual pytest tests may run.
description_source: https://raw.githubusercontent.com/pytest-dev/pytest-timeout/2.4.0/README.rst
latest_known_version: 2.4.0
latest_known_version_source: https://pypi.org/pypi/pytest-timeout/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: build-time-only
  reason: The plugin times tests and stops those that exceed their limit.
aliases: []
registry: pypi/pytest-timeout
id: pytest-timeout
name: pytest-timeout
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Enforcing a test timeout does not establish a network session.
  sources:
    - url: https://raw.githubusercontent.com/pytest-dev/pytest-timeout/2.4.0/README.rst
      title: pytest-timeout 2.4.0 README.rst
      published: null
      accessed: 2026-12-29
      quote: |-
        This plugin will time each test and terminate it when it takes too
        long.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: A test timer performs no digital signing.
  sources:
    - url: https://raw.githubusercontent.com/pytest-dev/pytest-timeout/2.4.0/README.rst
      title: pytest-timeout 2.4.0 README.rst
      published: null
      accessed: 2026-12-29
      quote: |-
        This plugin will time each test and terminate it when it takes too
        long.
summary: The plugin enforces test timeouts. Network requests made by test code depend on the code under test.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: pypi/pytest
    constraint: ">=7.0.0"
    usage: runtime
    source: https://pypi.org/pypi/pytest-timeout/2.4.0/json
    basis: declared
    phase: build
    relationship: context
    scope: The pytest-timeout plugin uses pytest’s test protocol to start and cancel timers. Pytest updates its plugin list in a separate maintenance task.
upstream_url: https://github.com/pytest-dev/pytest-timeout
---

The plugin enforces test timeouts. Network requests made by test code depend on the code under test.
