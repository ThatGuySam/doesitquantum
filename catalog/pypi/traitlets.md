---
schema_version: 3
description: Traitlets adds typed attributes, validation and configuration to Python applications.
description_source: https://pypi.org/pypi/traitlets/5.16.1/json
latest_known_version: 5.16.1
latest_known_version_source: https://pypi.org/pypi/traitlets/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: dependency
  reason: The typing and lint environments use pre-commit with remote hook repositories.
  phase: build
aliases: []
registry: pypi/traitlets
id: traitlets
name: Traitlets
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The development tool handles any key exchange when retrieving hooks.
  sources:
    - url: https://raw.githubusercontent.com/ipython/traitlets/v5.16.1/README.md
      title: Traitlets 5.16.1 README.md
      published: null
      accessed: 2026-12-29
      quote: the enforcement of strong typing for attributes of Python objects
    - url: https://raw.githubusercontent.com/ipython/traitlets/v5.16.1/pyproject.toml
      title: Traitlets 5.16.1 pyproject.toml
      published: null
      accessed: 2026-12-29
      quote: test = "pre-commit run --all-files --hook-stage manual mypy"
    - url: https://raw.githubusercontent.com/ipython/traitlets/v5.16.1/.pre-commit-config.yaml
      title: Traitlets 5.16.1 .pre-commit-config.yaml
      published: null
      accessed: 2026-12-29
      quote: "repo: https://github.com/pre-commit/pre-commit-hooks"
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The development tool handles authentication of remote hook repositories.
  sources:
    - url: https://raw.githubusercontent.com/ipython/traitlets/v5.16.1/README.md
      title: Traitlets 5.16.1 README.md
      published: null
      accessed: 2026-12-29
      quote: the enforcement of strong typing for attributes of Python objects
    - url: https://raw.githubusercontent.com/ipython/traitlets/v5.16.1/pyproject.toml
      title: Traitlets 5.16.1 pyproject.toml
      published: null
      accessed: 2026-12-29
      quote: test = "pre-commit run --all-files --hook-stage manual mypy"
    - url: https://raw.githubusercontent.com/ipython/traitlets/v5.16.1/.pre-commit-config.yaml
      title: Traitlets 5.16.1 .pre-commit-config.yaml
      published: null
      accessed: 2026-12-29
      quote: "repo: https://github.com/pre-commit/pre-commit-hooks"
summary: Development checks use pre-commit. Key exchange and signature support for fetching the hooks remain unresolved.
last_verified: 2026-12-29
confidence: primary
upstream_url: https://github.com/ipython/traitlets
dependencies:
  - target: pypi/argcomplete
    constraint: '>=3.0.3; python_version < "3.12" and extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/traitlets/5.16.1/json
    basis: declared
    phase: build
  - target: pypi/argcomplete
    constraint: '>=3.5.2; python_version >= "3.12" and extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/traitlets/5.16.1/json
    basis: declared
    phase: build
  - target: pypi/mypy
    constraint: '>=2.0; implementation_name != "pypy" and extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/traitlets/5.16.1/json
    basis: declared
    phase: build
  - target: pypi/myst-parser
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/traitlets/5.16.1/json
    basis: declared
    phase: build
  - target: pypi/pre-commit
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/traitlets/5.16.1/json
    basis: declared
    phase: build
  - target: pypi/pydata-sphinx-theme
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/traitlets/5.16.1/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: <10.0,>=7.0; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/traitlets/5.16.1/json
    basis: declared
    phase: build
    relationship: context
    scope: Traitlets uses pytest for tests and runs pre-commit in separate typing and lint environments. Pytest updates its plugin list in a separate maintenance task.
  - target: pypi/pytest-mock
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/traitlets/5.16.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-mypy-testing
    constraint: ; implementation_name != "pypy" and extra == "test"
    usage: possible
    source: https://pypi.org/pypi/traitlets/5.16.1/json
    basis: declared
    phase: build
  - target: pypi/sphinx
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/traitlets/5.16.1/json
    basis: declared
    phase: build
---

Development checks use pre-commit. Key exchange and signature support for fetching the hooks remain unresolved.

The [typing and lint environments](https://raw.githubusercontent.com/ipython/traitlets/v5.16.1/pyproject.toml) run pre-commit and the [hook configuration](https://raw.githubusercontent.com/ipython/traitlets/v5.16.1/.pre-commit-config.yaml) names remote repositories. Attribute validation in an application is separate from developer tooling.
