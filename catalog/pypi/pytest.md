---
schema_version: 3
description: "Pytest discovers and runs tests written in Python."
description_source: https://pypi.org/pypi/pytest/json
latest_known_version: 9.2.0
latest_known_version_source: https://pypi.org/pypi/pytest/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: pypi/pytest
dependencies:
  - target: pypi/colorama
    constraint: ">=0.4"
    usage: possible
    source: https://pypi.org/pypi/pytest/json
  - target: pypi/exceptiongroup
    constraint: ">=1"
    usage: possible
    source: https://pypi.org/pypi/pytest/json
  - target: pypi/iniconfig
    constraint: ">=2"
    usage: runtime
    source: https://pypi.org/pypi/pytest/json
  - target: pypi/packaging
    constraint: ">=24"
    usage: runtime
    source: https://pypi.org/pypi/pytest/json
  - target: pypi/pluggy
    constraint: <2,>=1.6
    usage: runtime
    source: https://pypi.org/pypi/pytest/json
  - target: pypi/pygments
    constraint: ">=2.15"
    usage: runtime
    source: https://pypi.org/pypi/pytest/json
  - target: pypi/tomli
    constraint: ">=2"
    usage: possible
    source: https://pypi.org/pypi/pytest/json
id: "pytest"
name: "pytest"
kind: "package"
ecosystem: "pypi"
vendor: "pytest-dev"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/pytest/json"
      title: "PyPI publisher metadata for pytest"
      published: null
      accessed: "2026-12-03"
      quote: "pytest: simple powerful testing with Python"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/pytest/json"
      title: "PyPI publisher metadata for pytest"
      published: null
      accessed: "2026-12-03"
      quote: "pytest: simple powerful testing with Python"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
