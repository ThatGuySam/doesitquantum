---
schema_version: 3
description: Zstandard bindings for Python.
description_source: https://pypi.org/pypi/zstandard/json
latest_known_version: 0.26.0
latest_known_version_source: https://pypi.org/pypi/zstandard/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Zstandard compression bindings; pure computation.
aliases: []
registry: pypi/zstandard
id: zstandard
name: zstandard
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
summary: Zstandard compression bindings; pure computation.
last_verified: 2026-12-09
confidence: unverified
dependencies:
  - target: pypi/cffi
    constraint: '>=2.1.0; platform_python_implementation != "PyPy" and extra == "cffi"'
    usage: possible
    source: https://pypi.org/pypi/zstandard/0.26.0/json
    basis: declared
---

Zstandard compression bindings; pure computation.
