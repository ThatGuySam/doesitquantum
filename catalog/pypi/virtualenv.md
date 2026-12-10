---
schema_version: 3
description: Virtual Python Environment builder.
description_source: https://pypi.org/pypi/virtualenv/json
latest_known_version: 21.17.2
latest_known_version_source: https://pypi.org/pypi/virtualenv/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The tool can download updated seed wheels from PyPI.
aliases: []
registry: pypi/virtualenv
id: virtualenv
name: virtualenv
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
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The tool can download updated seed wheels from PyPI.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://github.com/pypa/virtualenv
dependencies:
  - target: pypi/distlib
    constraint: <1,>=0.4.3
    usage: runtime
    source: https://pypi.org/pypi/virtualenv/21.17.2/json
    basis: declared
  - target: pypi/filelock
    constraint: <5,>=3.24.2
    usage: runtime
    source: https://pypi.org/pypi/virtualenv/21.17.2/json
    basis: declared
  - target: pypi/packaging
    constraint: ">=26.3"
    usage: runtime
    source: https://pypi.org/pypi/virtualenv/21.17.2/json
    basis: declared
  - target: pypi/platformdirs
    constraint: <5,>=4.4
    usage: runtime
    source: https://pypi.org/pypi/virtualenv/21.17.2/json
    basis: declared
  - target: pypi/python-discovery
    constraint: ">=1.6.1"
    usage: runtime
    source: https://pypi.org/pypi/virtualenv/21.17.2/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: '>=4.16; python_version < "3.11"'
    usage: runtime
    source: https://pypi.org/pypi/virtualenv/21.17.2/json
    basis: declared
---

The tool can download updated seed wheels from PyPI.
