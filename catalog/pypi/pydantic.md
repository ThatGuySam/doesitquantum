---
schema_version: 3
description: Data validation using Python type hints.
description_source: https://pypi.org/pypi/pydantic/json
latest_known_version: 2.14.4
latest_known_version_source: https://pypi.org/pypi/pydantic/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package validates and parses Python data using type annotations.
aliases: []
registry: pypi/pydantic
dependencies:
  - target: pypi/annotated-types
    constraint: ">=0.6.0"
    usage: runtime
    source: https://pypi.org/pypi/pydantic/2.14.4/json
    basis: declared
  - target: pypi/email-validator
    constraint: '>=2.0.0; extra == "email"'
    usage: possible
    source: https://pypi.org/pypi/pydantic/2.14.4/json
    basis: declared
  - target: pypi/pydantic-core
    constraint: ==2.50.5
    usage: runtime
    source: https://pypi.org/pypi/pydantic/2.14.4/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: ">=4.16.0"
    usage: runtime
    source: https://pypi.org/pypi/pydantic/2.14.4/json
    basis: declared
  - target: pypi/typing-inspection
    constraint: ">=0.4.4"
    usage: runtime
    source: https://pypi.org/pypi/pydantic/2.14.4/json
    basis: declared
  - target: pypi/tzdata
    constraint: ; platform_system == "Windows" and extra == "timezone"
    usage: possible
    source: https://pypi.org/pypi/pydantic/2.14.4/json
    basis: declared
id: "pydantic"
name: "pydantic"
kind: "package"
ecosystem: "pypi"
vendor: "pydantic"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/pydantic/json
      title: PyPI publisher metadata for pydantic
      published: null
      accessed: 2026-12-03
      quote: Data validation using Python type hints
    - url: https://pypi.org/pypi/pydantic/2.14.4/json
      title: Python package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Data validation using Python type hints
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/pydantic/json
      title: PyPI publisher metadata for pydantic
      published: null
      accessed: 2026-12-03
      quote: Data validation using Python type hints
    - url: https://pypi.org/pypi/pydantic/2.14.4/json
      title: Python package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Data validation using Python type hints
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
