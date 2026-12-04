---
schema_version: 3
description: Data validation using Python type hints.
description_source: https://pypi.org/pypi/pydantic/json
latest_known_version: 2.14.4
latest_known_version_source: https://pypi.org/pypi/pydantic/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: pypi/pydantic
dependencies:
  - target: pypi/annotated-types
    constraint: ">=0.6.0"
    usage: runtime
    source: https://pypi.org/pypi/pydantic/json
  - target: pypi/email-validator
    constraint: ">=2.0.0"
    usage: possible
    source: https://pypi.org/pypi/pydantic/json
  - target: pypi/pydantic-core
    constraint: ==2.50.5
    usage: runtime
    source: https://pypi.org/pypi/pydantic/json
  - target: pypi/typing-extensions
    constraint: ">=4.16.0"
    usage: runtime
    source: https://pypi.org/pypi/pydantic/json
  - target: pypi/typing-inspection
    constraint: ">=0.4.4"
    usage: runtime
    source: https://pypi.org/pypi/pydantic/json
  - target: pypi/tzdata
    constraint: "*"
    usage: possible
    source: https://pypi.org/pypi/pydantic/json
id: "pydantic"
name: "pydantic"
kind: "package"
ecosystem: "pypi"
vendor: "pydantic"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/pydantic/json"
      title: "PyPI publisher metadata for pydantic"
      published: null
      accessed: "2026-12-03"
      quote: "Data validation using Python type hints"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/pydantic/json"
      title: "PyPI publisher metadata for pydantic"
      published: null
      accessed: "2026-12-03"
      quote: "Data validation using Python type hints"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
