---
schema_version: 3
description: "Pytest discovers and runs tests written in Python."
description_source: https://pypi.org/pypi/pytest/json
latest_known_version: 9.2.0
latest_known_version_source: https://pypi.org/pypi/pytest/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package discovers and executes user-supplied test code.
aliases: []
registry: pypi/pytest
dependencies:
  - target: pypi/argcomplete
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/pytest/9.2.0/json
    basis: declared
    phase: build
  - target: pypi/asynctest
    constraint: ; python_version < "3.11" and extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/pytest/9.2.0/json
    basis: declared
    phase: build
  - target: pypi/attrs
    constraint: '>=23.1; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/pytest/9.2.0/json
    basis: declared
    phase: build
  - target: pypi/colorama
    constraint: '>=0.4; sys_platform == "win32"'
    usage: possible
    source: https://pypi.org/pypi/pytest/9.2.0/json
    basis: declared
  - target: pypi/coverage
    constraint: '>=7.5; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/pytest/9.2.0/json
    basis: declared
    phase: build
  - target: pypi/exceptiongroup
    constraint: '>=1; python_version < "3.11"'
    usage: possible
    source: https://pypi.org/pypi/pytest/9.2.0/json
    basis: declared
  - target: pypi/hypothesis
    constraint: '>=6.75; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/pytest/9.2.0/json
    basis: declared
    phase: build
  - target: pypi/iniconfig
    constraint: ">=2"
    usage: runtime
    source: https://pypi.org/pypi/pytest/9.2.0/json
    basis: declared
  - target: pypi/mock
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/pytest/9.2.0/json
    basis: declared
    phase: build
  - target: pypi/numpy
    constraint: '>=1.26; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/pytest/9.2.0/json
    basis: declared
    phase: build
  - target: pypi/packaging
    constraint: ">=24"
    usage: runtime
    source: https://pypi.org/pypi/pytest/9.2.0/json
    basis: declared
  - target: pypi/pexpect
    constraint: '>=4.9; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/pytest/9.2.0/json
    basis: declared
    phase: build
  - target: pypi/pluggy
    constraint: <2,>=1.6
    usage: runtime
    source: https://pypi.org/pypi/pytest/9.2.0/json
    basis: declared
  - target: pypi/pygments
    constraint: ">=2.15"
    usage: runtime
    source: https://pypi.org/pypi/pytest/9.2.0/json
    basis: declared
  - target: pypi/pytest-xdist
    constraint: '>=3.5; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/pytest/9.2.0/json
    basis: declared
    phase: build
  - target: pypi/pyyaml
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/pytest/9.2.0/json
    basis: declared
    phase: build
  - target: pypi/requests
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/pytest/9.2.0/json
    basis: declared
    phase: build
  - target: pypi/setuptools
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/pytest/9.2.0/json
    basis: declared
    phase: build
  - target: pypi/tomli
    constraint: '>=2; python_version < "3.11"'
    usage: possible
    source: https://pypi.org/pypi/pytest/9.2.0/json
    basis: declared
  - target: pypi/xmlschema
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/pytest/9.2.0/json
    basis: declared
    phase: build
id: "pytest"
name: "pytest"
kind: "package"
ecosystem: "pypi"
vendor: "pytest-dev"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/pytest/json
      title: PyPI publisher metadata for pytest
      published: null
      accessed: 2026-12-03
      quote: "pytest: simple powerful testing with Python"
    - url: https://pypi.org/pypi/pytest/9.2.0/json
      title: Python package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: "pytest: simple powerful testing with Python"
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/pytest/json
      title: PyPI publisher metadata for pytest
      published: null
      accessed: 2026-12-03
      quote: "pytest: simple powerful testing with Python"
    - url: https://pypi.org/pypi/pytest/9.2.0/json
      title: Python package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: "pytest: simple powerful testing with Python"
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
