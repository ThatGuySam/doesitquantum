---
schema_version: 3
description: Internationalized Domain Names in Applications (IDNA).
description_source: https://pypi.org/pypi/idna/json
latest_known_version: "3.21"
latest_known_version_source: https://pypi.org/pypi/idna/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package converts internationalized domain names as text.
aliases: []
registry: pypi/idna
dependencies:
  - target: pypi/coverage
    constraint: '>=7.10.0; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/idna/3.21/json
    basis: declared
  - target: pypi/hypothesis
    constraint: '>=6.141.1; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/idna/3.21/json
    basis: declared
  - target: pypi/mypy
    constraint: '>=1.11.2; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/idna/3.21/json
    basis: declared
  - target: pypi/pytest
    constraint: '>=8.3.2; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/idna/3.21/json
    basis: declared
  - target: pypi/ruff
    constraint: '>=0.16.0; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/idna/3.21/json
    basis: declared
  - target: pypi/ty
    constraint: '>=0.0.37; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/idna/3.21/json
    basis: declared
id: "idna"
name: idna (Python package)
kind: "package"
ecosystem: "pypi"
vendor: "kjd"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/idna/json
      title: PyPI publisher metadata for idna
      published: null
      accessed: 2026-12-03
      quote: Internationalized Domain Names in Applications (IDNA)
    - url: https://pypi.org/pypi/idna/3.21/json
      title: Python package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Internationalized Domain Names in Applications (IDNA)
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/idna/json
      title: PyPI publisher metadata for idna
      published: null
      accessed: 2026-12-03
      quote: Internationalized Domain Names in Applications (IDNA)
    - url: https://pypi.org/pypi/idna/3.21/json
      title: Python package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Internationalized Domain Names in Applications (IDNA)
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
