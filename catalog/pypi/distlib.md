---
schema_version: 3
description: Distribution utilities.
description_source: https://pypi.org/pypi/distlib/json
latest_known_version: 0.4.5
latest_known_version_source: https://pypi.org/pypi/distlib/json
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The package queries package indexes and can upload distributions over HTTPS.
aliases: []
registry: pypi/distlib
id: distlib
name: distlib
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
  sources:
    - url: https://distlib.readthedocs.io/en/latest/overview.html
      title: distlib overview and release history
      published: null
      accessed: 2026-12-10
      quote: 0.4.5
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The package queries package indexes and can upload distributions over HTTPS.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://github.com/pypa/distlib
dependencies:
  - target: runtime/python
    basis: inferred
    phase: runtime
    usage: possible
    constraint: distlib 0.4.5 package-index requests to an HTTPS URL under CPython
    source: https://raw.githubusercontent.com/pypa/distlib/0.4.5/distlib/index.py
---

The package queries package indexes and can upload distributions over HTTPS.
