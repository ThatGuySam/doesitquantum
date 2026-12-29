---
schema_version: 3
description: Backport of PEP 654 (exception groups).
description_source: https://pypi.org/pypi/exceptiongroup/json
latest_known_version: 1.3.2
latest_known_version_source: https://pypi.org/pypi/exceptiongroup/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Backport of PEP 654 exception groups; pure Python.
aliases: []
registry: pypi/exceptiongroup
id: exceptiongroup
name: exceptiongroup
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
summary: Backport of PEP 654 exception groups; pure Python.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/agronholm/exceptiongroup
dependencies:
  - target: pypi/pytest
    constraint: '>=6; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/exceptiongroup/1.3.2/json
    basis: declared
    phase: build
    relationship: context
    scope: ExceptionGroup invokes python -m pytest to run its tests. Pytest updates its plugin list in a separate maintenance task.
  - target: pypi/typing-extensions
    constraint: '>=4.6.0; python_version < "3.13"'
    usage: possible
    source: https://pypi.org/pypi/exceptiongroup/1.3.2/json
    basis: declared
---

Backport of PEP 654 exception groups; pure Python.
