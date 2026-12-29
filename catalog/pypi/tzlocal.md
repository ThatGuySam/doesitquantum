---
schema_version: 3
description: tzinfo object for the local timezone.
description_source: https://pypi.org/pypi/tzlocal/json
latest_known_version: 5.4.5
latest_known_version_source: https://pypi.org/pypi/tzlocal/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Determines the local timezone from system configuration.
aliases: []
registry: pypi/tzlocal
id: tzlocal
name: tzlocal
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
summary: Determines the local timezone from system configuration.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/regebro/tzlocal
dependencies:
  - target: pypi/check-manifest
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/tzlocal/5.4.5/json
    basis: declared
    phase: build
  - target: pypi/pyroma
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/tzlocal/5.4.5/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: '>=4.3; extra == "testing"'
    usage: possible
    source: https://pypi.org/pypi/tzlocal/5.4.5/json
    basis: declared
    phase: build
    relationship: context
    scope: The tzlocal testing extra includes pytest and directs discovery to the tests directory. Pytest updates its plugin list in a separate maintenance task.
  - target: pypi/pytest-cov
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/tzlocal/5.4.5/json
    basis: declared
    phase: build
  - target: pypi/pytest-mock
    constraint: '>=3.3; extra == "testing"'
    usage: possible
    source: https://pypi.org/pypi/tzlocal/5.4.5/json
    basis: declared
    phase: build
  - target: pypi/ruff
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/tzlocal/5.4.5/json
    basis: declared
    phase: build
  - target: pypi/tzdata
    constraint: ; platform_system == "Windows"
    usage: possible
    source: https://pypi.org/pypi/tzlocal/5.4.5/json
    basis: declared
  - target: pypi/zest-releaser
    constraint: ; extra == "devenv"
    usage: possible
    source: https://pypi.org/pypi/tzlocal/5.4.5/json
    basis: declared
---

Determines the local timezone from system configuration.
