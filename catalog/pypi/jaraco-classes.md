---
schema_version: 3
description: jaraco.classes provides helpers for Python classes, including properties defined at the class level.
description_source: https://pypi.org/pypi/jaraco-classes/3.4.0/json
latest_known_version: 3.4.0
latest_known_version_source: https://pypi.org/pypi/jaraco-classes/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: dependency
  reason: The development configuration delegates remote Ruff hook installation to pre-commit.
  phase: build
aliases: []
registry: pypi/jaraco-classes
id: jaraco-classes
name: jaraco.classes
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
    - url: https://pypi.org/pypi/jaraco-classes/3.4.0/json
      title: jaraco-classes 3.4.0 release description
      published: 2024-03-31
      accessed: 2026-12-28
      quote: Utility functions for Python class constructs
    - url: https://raw.githubusercontent.com/jaraco/jaraco.classes/v3.4.0/jaraco/classes/properties.py
      title: jaraco-classes 3.4.0 jaraco/classes/properties.py
      published: null
      accessed: 2026-12-29
      quote: Like @property but applies at the class level.
    - url: https://raw.githubusercontent.com/jaraco/jaraco.classes/v3.4.0/.pre-commit-config.yaml
      title: jaraco-classes 3.4.0 .pre-commit-config.yaml
      published: null
      accessed: 2026-12-29
      quote: "repo: https://github.com/astral-sh/ruff-pre-commit"
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The development tool and its transport handle authentication of the repository.
  sources:
    - url: https://pypi.org/pypi/jaraco-classes/3.4.0/json
      title: jaraco-classes 3.4.0 release description
      published: 2024-03-31
      accessed: 2026-12-28
      quote: Utility functions for Python class constructs
    - url: https://raw.githubusercontent.com/jaraco/jaraco.classes/v3.4.0/jaraco/classes/properties.py
      title: jaraco-classes 3.4.0 jaraco/classes/properties.py
      published: null
      accessed: 2026-12-29
      quote: Like @property but applies at the class level.
    - url: https://raw.githubusercontent.com/jaraco/jaraco.classes/v3.4.0/.pre-commit-config.yaml
      title: jaraco-classes 3.4.0 .pre-commit-config.yaml
      published: null
      accessed: 2026-12-29
      quote: "repo: https://github.com/astral-sh/ruff-pre-commit"
summary: Class properties operate locally. Setting up the optional development hooks can fetch Ruff through pre-commit.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: pypi/furo
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/jaraco-classes/3.4.0/json
    basis: declared
    phase: build
  - target: pypi/jaraco-packaging
    constraint: '>=9.3; extra == "docs"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-classes/3.4.0/json
    basis: declared
    phase: build
  - target: pypi/jaraco-tidelift
    constraint: '>=1.4; extra == "docs"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-classes/3.4.0/json
    basis: declared
    phase: build
  - target: pypi/more-itertools
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/jaraco-classes/3.4.0/json
    basis: declared
  - target: pypi/pytest
    constraint: '>=6; extra == "testing"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-classes/3.4.0/json
    basis: declared
    phase: build
    relationship: context
    scope: The jaraco.classes testing extra supplies pytest for the package’s test suite. Pytest updates its plugin list in a separate maintenance task.
  - target: pypi/pytest-checkdocs
    constraint: '>=2.4; extra == "testing"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-classes/3.4.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/jaraco-classes/3.4.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-enabler
    constraint: '>=2.2; extra == "testing"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-classes/3.4.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-mypy
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/jaraco-classes/3.4.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-ruff
    constraint: '>=0.2.1; extra == "testing"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-classes/3.4.0/json
    basis: declared
    phase: build
  - target: pypi/rst-linker
    constraint: '>=1.9; extra == "docs"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-classes/3.4.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx
    constraint: '>=3.5; extra == "docs"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-classes/3.4.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx-lint
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/jaraco-classes/3.4.0/json
    basis: declared
    phase: build
upstream_url: https://github.com/jaraco/jaraco.classes
---

Class properties operate locally. Setting up the optional development hooks can fetch Ruff through pre-commit.
