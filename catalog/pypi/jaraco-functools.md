---
schema_version: 3
description: jaraco.functools extends Python’s function utilities with composition and caching helpers.
description_source: https://pypi.org/pypi/jaraco-functools/4.6.0/json
latest_known_version: 4.6.0
latest_known_version_source: https://pypi.org/pypi/jaraco-functools/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: dependency
  reason: The development configuration delegates remote Ruff hook installation to pre-commit.
  phase: build
aliases: []
registry: pypi/jaraco-functools
id: jaraco-functools
name: jaraco.functools
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The tool that retrieves the development hooks handles any key exchange.
  sources:
    - url: https://pypi.org/pypi/jaraco-functools/4.6.0/json
      title: jaraco-functools 4.6.0 release description
      published: 2026-07-14
      accessed: 2026-12-28
      quote: Functools like those found in stdlib
    - url: https://raw.githubusercontent.com/jaraco/jaraco.functools/v4.6.0/jaraco/functools/__init__.py
      title: jaraco-functools 4.6.0 jaraco/functools/__init__.py
      published: null
      accessed: 2026-12-29
      quote: Compose any number of unary functions into a single unary function.
    - url: https://raw.githubusercontent.com/jaraco/jaraco.functools/v4.6.0/.pre-commit-config.yaml
      title: jaraco-functools 4.6.0 .pre-commit-config.yaml
      published: null
      accessed: 2026-12-29
      quote: "repo: https://github.com/astral-sh/ruff-pre-commit"
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The development tool and its transport handle authentication of the repository.
  sources:
    - url: https://pypi.org/pypi/jaraco-functools/4.6.0/json
      title: jaraco-functools 4.6.0 release description
      published: 2026-07-14
      accessed: 2026-12-28
      quote: Functools like those found in stdlib
    - url: https://raw.githubusercontent.com/jaraco/jaraco.functools/v4.6.0/jaraco/functools/__init__.py
      title: jaraco-functools 4.6.0 jaraco/functools/__init__.py
      published: null
      accessed: 2026-12-29
      quote: Compose any number of unary functions into a single unary function.
    - url: https://raw.githubusercontent.com/jaraco/jaraco.functools/v4.6.0/.pre-commit-config.yaml
      title: jaraco-functools 4.6.0 .pre-commit-config.yaml
      published: null
      accessed: 2026-12-29
      quote: "repo: https://github.com/astral-sh/ruff-pre-commit"
summary: Function composition is local. The development configuration points pre-commit at remote Ruff hooks.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: pypi/furo
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/jaraco-functools/4.6.0/json
    basis: declared
    phase: build
  - target: pypi/jaraco-classes
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/jaraco-functools/4.6.0/json
    basis: declared
    phase: build
  - target: pypi/jaraco-packaging
    constraint: '>=9.3; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-functools/4.6.0/json
    basis: declared
    phase: build
  - target: pypi/jaraco-tidelift
    constraint: '>=1.4; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-functools/4.6.0/json
    basis: declared
    phase: build
  - target: pypi/more-itertools
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/jaraco-functools/4.6.0/json
    basis: declared
  - target: pypi/pytest
    constraint: '!=8.1.*,>=6; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-functools/4.6.0/json
    basis: declared
    phase: build
    relationship: context
    scope: The jaraco.functools test environment runs pytest for package checks. Pytest updates its plugin list in a separate maintenance task.
  - target: pypi/pytest-checkdocs
    constraint: '>=2.14; extra == "check"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-functools/4.6.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: ; extra == "cover"
    usage: possible
    source: https://pypi.org/pypi/jaraco-functools/4.6.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-enabler
    constraint: '>=3.4; extra == "enabler"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-functools/4.6.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-mypy
    constraint: '>=1.0.1; platform_python_implementation != "PyPy" and extra == "type"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-functools/4.6.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-ruff
    constraint: '>=0.2.1; sys_platform != "cygwin" and extra == "check"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-functools/4.6.0/json
    basis: declared
    phase: build
  - target: pypi/rst-linker
    constraint: '>=1.9; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-functools/4.6.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx
    constraint: '>=3.5; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-functools/4.6.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx-lint
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/jaraco-functools/4.6.0/json
    basis: declared
    phase: build
upstream_url: https://github.com/jaraco/jaraco.functools
---

Function composition is local. The development configuration points pre-commit at remote Ruff hooks.
