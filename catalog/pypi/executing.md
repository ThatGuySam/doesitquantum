---
schema_version: 3
description: executing identifies the Python syntax tree node running in a stack frame.
description_source: https://pypi.org/pypi/executing/2.3.0/json
latest_known_version: 2.3.0
latest_known_version_source: https://pypi.org/pypi/executing/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: dependency
  reason: The development configuration delegates remote Ruff hook installation to pre-commit.
  phase: build
aliases: []
registry: pypi/executing
id: executing
name: executing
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
    - url: https://pypi.org/pypi/executing/2.3.0/json
      title: executing 2.3.0 release description
      published: 2026-10-10
      accessed: 2026-12-28
      quote: This mini-package lets you get information about what a frame is currently doing, particularly the AST node being executed.
    - url: https://raw.githubusercontent.com/alexmojaki/executing/v2.3.0/development.md
      title: executing 2.3.0 development.md
      published: null
      accessed: 2026-12-29
      quote: pre-commit run --all-files
    - url: https://raw.githubusercontent.com/alexmojaki/executing/v2.3.0/.pre-commit-config.yaml
      title: executing 2.3.0 .pre-commit-config.yaml
      published: null
      accessed: 2026-12-29
      quote: "repo: https://github.com/astral-sh/ruff-pre-commit"
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The development tool and its transport handle authentication of the repository.
  sources:
    - url: https://pypi.org/pypi/executing/2.3.0/json
      title: executing 2.3.0 release description
      published: 2026-10-10
      accessed: 2026-12-28
      quote: This mini-package lets you get information about what a frame is currently doing, particularly the AST node being executed.
    - url: https://raw.githubusercontent.com/alexmojaki/executing/v2.3.0/development.md
      title: executing 2.3.0 development.md
      published: null
      accessed: 2026-12-29
      quote: pre-commit run --all-files
    - url: https://raw.githubusercontent.com/alexmojaki/executing/v2.3.0/.pre-commit-config.yaml
      title: executing 2.3.0 .pre-commit-config.yaml
      published: null
      accessed: 2026-12-29
      quote: "repo: https://github.com/astral-sh/ruff-pre-commit"
summary: Frame inspection is local. Development checks use pre-commit to obtain Ruff hooks from a remote repository.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: pypi/asttokens
    constraint: '>=2.1.0; extra == "tests"'
    usage: possible
    source: https://pypi.org/pypi/executing/2.3.0/json
    basis: declared
    phase: build
  - target: pypi/coverage
    constraint: '[toml]; extra == "tests"'
    usage: possible
    source: https://pypi.org/pypi/executing/2.3.0/json
    basis: declared
    phase: build
  - target: pypi/coverage-enable-subprocess
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/executing/2.3.0/json
    basis: declared
    phase: build
  - target: pypi/ipython
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/executing/2.3.0/json
    basis: declared
    phase: build
  - target: pypi/littleutils
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/executing/2.3.0/json
    basis: declared
    phase: build
  - target: pypi/pysource-minimize
    constraint: '>=0.10.1; extra == "tests"'
    usage: possible
    source: https://pypi.org/pypi/executing/2.3.0/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/executing/2.3.0/json
    basis: declared
    phase: build
    relationship: context
    scope: The executing test environment runs pytest on its tests directory. Pytest updates its plugin list in a separate maintenance task.
  - target: pypi/rich
    constraint: ; python_version >= "3.11" and extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/executing/2.3.0/json
    basis: declared
    phase: build
upstream_url: https://github.com/alexmojaki/executing
---

Frame inspection is local. Development checks use pre-commit to obtain Ruff hooks from a remote repository.
