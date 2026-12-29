---
schema_version: 3
description: JSON Referencing + Python.
description_source: https://pypi.org/pypi/referencing/json
latest_known_version: 0.37.0
latest_known_version_source: https://pypi.org/pypi/referencing/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented operation does not open network connections or use public keys.
aliases: []
registry: pypi/referencing
dependencies:
  - target: pypi/attrs
    constraint: ">=22.2.0"
    usage: runtime
    source: https://pypi.org/pypi/referencing/0.37.0/json
    basis: declared
  - target: pypi/rpds-py
    constraint: ">=0.7.0"
    usage: runtime
    source: https://pypi.org/pypi/referencing/0.37.0/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: '>=4.4.0; python_version < "3.13"'
    usage: possible
    source: https://pypi.org/pypi/referencing/0.37.0/json
    basis: declared
id: "referencing"
name: "referencing"
kind: "package"
ecosystem: "pypi"
vendor: "python-jsonschema"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/referencing/json"
      title: "PyPI publisher metadata for referencing"
      published: null
      accessed: "2026-12-03"
      quote: "JSON Referencing + Python"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/referencing/json"
      title: "PyPI publisher metadata for referencing"
      published: null
      accessed: "2026-12-03"
      quote: "JSON Referencing + Python"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
