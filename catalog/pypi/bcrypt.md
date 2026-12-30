---
schema_version: 3
description: Modern password hashing for your software and your servers.
description_source: https://pypi.org/pypi/bcrypt/json
latest_known_version: 5.1.0
latest_known_version_source: https://pypi.org/pypi/bcrypt/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented scope is local or type-only and supplies no indication of network requests.
aliases: []
registry: pypi/bcrypt
id: bcrypt
name: bcrypt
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
summary: The documented scope is local or type-only and supplies no indication of network requests.
last_verified: 2026-12-09
confidence: unverified
dependencies:
  - target: pypi/mypy
    constraint: ; extra == "typecheck"
    usage: possible
    source: https://pypi.org/pypi/bcrypt/5.1.0/json
    basis: declared
  - target: pypi/pytest
    constraint: '!=3.3.0,>=3.2.1; extra == "tests"'
    usage: possible
    source: https://pypi.org/pypi/bcrypt/5.1.0/json
    basis: declared
    phase: build
---

The documented scope is local or type-only and supplies no indication of network requests.
