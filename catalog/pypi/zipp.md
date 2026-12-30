---
schema_version: 3
description: Backport of pathlib-compatible object wrapper for zip files.
description_source: https://pypi.org/pypi/zipp/json
latest_known_version: 4.1.2
latest_known_version_source: https://pypi.org/pypi/zipp/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package exposes path operations over ZIP archives.
aliases: []
registry: pypi/zipp
dependencies:
  - target: pypi/big-o
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/zipp/4.1.2/json
    basis: declared
    phase: build
  - target: pypi/furo
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/zipp/4.1.2/json
    basis: declared
    phase: build
  - target: pypi/jaraco-functools
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/zipp/4.1.2/json
    basis: declared
    phase: build
  - target: pypi/jaraco-itertools
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/zipp/4.1.2/json
    basis: declared
    phase: build
  - target: pypi/jaraco-packaging
    constraint: '>=9.3; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/zipp/4.1.2/json
    basis: declared
    phase: build
  - target: pypi/jaraco-test
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/zipp/4.1.2/json
    basis: declared
    phase: build
  - target: pypi/jaraco-tidelift
    constraint: '>=1.4; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/zipp/4.1.2/json
    basis: declared
    phase: build
  - target: pypi/more-itertools
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/zipp/4.1.2/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: '!=8.1.*,>=6; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/zipp/4.1.2/json
    basis: declared
    phase: build
  - target: pypi/pytest-checkdocs
    constraint: '>=2.14; extra == "check"'
    usage: possible
    source: https://pypi.org/pypi/zipp/4.1.2/json
    basis: declared
  - target: pypi/pytest-cov
    constraint: ; extra == "cover"
    usage: possible
    source: https://pypi.org/pypi/zipp/4.1.2/json
    basis: declared
  - target: pypi/pytest-enabler
    constraint: '>=3.4; extra == "enabler"'
    usage: possible
    source: https://pypi.org/pypi/zipp/4.1.2/json
    basis: declared
  - target: pypi/pytest-ignore-flaky
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/zipp/4.1.2/json
    basis: declared
    phase: build
  - target: pypi/pytest-mypy
    constraint: '>=1.0.1; platform_python_implementation != "PyPy" and extra == "type"'
    usage: possible
    source: https://pypi.org/pypi/zipp/4.1.2/json
    basis: declared
  - target: pypi/pytest-ruff
    constraint: '>=0.2.1; sys_platform != "cygwin" and extra == "check"'
    usage: possible
    source: https://pypi.org/pypi/zipp/4.1.2/json
    basis: declared
  - target: pypi/rst-linker
    constraint: '>=1.9; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/zipp/4.1.2/json
    basis: declared
    phase: build
  - target: pypi/sphinx
    constraint: '>=3.5; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/zipp/4.1.2/json
    basis: declared
    phase: build
  - target: pypi/sphinx-lint
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/zipp/4.1.2/json
    basis: declared
    phase: build
id: "zipp"
name: "zipp"
kind: "package"
ecosystem: "pypi"
vendor: "jaraco"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/zipp/json
      title: PyPI publisher metadata for zipp
      published: null
      accessed: 2026-12-03
      quote: Backport of pathlib-compatible object wrapper for zip files
    - url: https://pypi.org/pypi/zipp/4.1.2/json
      title: Python package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Backport of pathlib-compatible object wrapper for zip files
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/zipp/json
      title: PyPI publisher metadata for zipp
      published: null
      accessed: 2026-12-03
      quote: Backport of pathlib-compatible object wrapper for zip files
    - url: https://pypi.org/pypi/zipp/4.1.2/json
      title: Python package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Backport of pathlib-compatible object wrapper for zip files
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
