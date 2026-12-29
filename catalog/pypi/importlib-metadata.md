---
schema_version: 3
description: Read metadata from Python packages.
description_source: https://pypi.org/pypi/importlib-metadata/json
latest_known_version: 10.2.0
latest_known_version_source: https://pypi.org/pypi/importlib-metadata/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package reads metadata from installed Python distributions.
aliases: []
registry: pypi/importlib-metadata
dependencies:
  - target: pypi/furo
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/10.2.0/json
    basis: declared
    phase: build
  - target: pypi/ipython
    constraint: ; extra == "perf"
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/10.2.0/json
    basis: declared
  - target: pypi/jaraco-packaging
    constraint: '>=9.3; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/10.2.0/json
    basis: declared
    phase: build
  - target: pypi/jaraco-tidelift
    constraint: '>=1.4; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/10.2.0/json
    basis: declared
    phase: build
  - target: pypi/lazy-importer
    constraint: '>=0.1; python_version < "3.15"'
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/10.2.0/json
    basis: declared
  - target: pypi/packaging
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/10.2.0/json
    basis: declared
    phase: build
  - target: pypi/pyfakefs
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/10.2.0/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: '!=8.1.*,>=6; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/10.2.0/json
    basis: declared
    phase: build
    relationship: context
    scope: The importlib_metadata test environment invokes pytest for its package checks. Pytest updates its plugin list in a separate maintenance task.
  - target: pypi/pytest-checkdocs
    constraint: '>=2.14; extra == "check"'
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/10.2.0/json
    basis: declared
  - target: pypi/pytest-cov
    constraint: ; extra == "cover"
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/10.2.0/json
    basis: declared
  - target: pypi/pytest-enabler
    constraint: '>=3.4; extra == "enabler"'
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/10.2.0/json
    basis: declared
  - target: pypi/pytest-mypy
    constraint: '>=1.0.1; platform_python_implementation != "PyPy" and extra == "type"'
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/10.2.0/json
    basis: declared
  - target: pypi/pytest-perf
    constraint: '>=0.17; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/10.2.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-ruff
    constraint: '>=0.2.1; sys_platform != "cygwin" and extra == "check"'
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/10.2.0/json
    basis: declared
  - target: pypi/rst-linker
    constraint: '>=1.9; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/10.2.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx
    constraint: '>=3.5; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/10.2.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx-lint
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/10.2.0/json
    basis: declared
    phase: build
  - target: pypi/zipp
    constraint: ">=3.20"
    usage: runtime
    source: https://pypi.org/pypi/importlib-metadata/10.2.0/json
    basis: declared
id: "importlib-metadata"
name: "importlib-metadata"
kind: "package"
ecosystem: "pypi"
vendor: "python"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/importlib-metadata/json
      title: PyPI publisher metadata for importlib-metadata
      published: null
      accessed: 2026-12-03
      quote: Read metadata from Python packages
    - url: https://pypi.org/pypi/importlib-metadata/10.2.0/json
      title: Python package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Read metadata from Python packages
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/importlib-metadata/json
      title: PyPI publisher metadata for importlib-metadata
      published: null
      accessed: 2026-12-03
      quote: Read metadata from Python packages
    - url: https://pypi.org/pypi/importlib-metadata/10.2.0/json
      title: Python package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Read metadata from Python packages
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
