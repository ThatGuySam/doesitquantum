---
schema_version: 3
description: Computer algebra system (CAS) in Python.
description_source: https://pypi.org/pypi/sympy/json
latest_known_version: 1.14.0
latest_known_version_source: https://pypi.org/pypi/sympy/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Computer algebra system; pure computation.
aliases: []
registry: pypi/sympy
id: sympy
name: sympy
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
summary: Computer algebra system; pure computation.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/sympy/sympy
dependencies:
  - target: pypi/hypothesis
    constraint: '>=6.70.0; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/sympy/1.14.0/json
    basis: declared
    phase: build
  - target: pypi/mpmath
    constraint: <1.4,>=1.1.0
    usage: runtime
    source: https://pypi.org/pypi/sympy/1.14.0/json
    basis: declared
  - target: pypi/pytest
    constraint: '>=7.1.0; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/sympy/1.14.0/json
    basis: declared
    phase: build
---

Computer algebra system; pure computation.
