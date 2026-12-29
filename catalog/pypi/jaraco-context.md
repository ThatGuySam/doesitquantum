---
schema_version: 3
description: jaraco.context provides Python context managers and decorators, including a helper that downloads archives.
description_source: https://pypi.org/pypi/jaraco-context/6.1.2/json
latest_known_version: 6.1.2
latest_known_version_source: https://pypi.org/pypi/jaraco-context/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The tarball context manager retrieves a caller-selected URL and the project defines remote development hooks.
  phase: both
aliases: []
registry: pypi/jaraco-context
id: jaraco-context
name: jaraco.context
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The URL and Python runtime determine the transport for the archive. Development hooks use Git.
  sources:
    - url: https://raw.githubusercontent.com/jaraco/jaraco.context/v6.1.2/README.rst
      title: jaraco.context 6.1.2 README.rst
      published: null
      accessed: 2026-12-29
      quote: "``tarball`` will download a tarball, extract it, change directory, yield, then clean up after."
    - url: https://raw.githubusercontent.com/jaraco/jaraco.context/v6.1.2/jaraco/context/__init__.py
      title: jaraco.context 6.1.2 __init__.py
      published: null
      accessed: 2026-12-29
      quote: Get a URL to a tarball, download, extract, yield, then clean up.
    - url: https://raw.githubusercontent.com/jaraco/jaraco.context/v6.1.2/.pre-commit-config.yaml
      title: jaraco.context 6.1.2 .pre-commit-config.yaml
      published: null
      accessed: 2026-12-29
      quote: "repo: https://github.com/astral-sh/ruff-pre-commit"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: For HTTPS downloads, the server certificate chain depends on the chosen URL.
  sources:
    - url: https://raw.githubusercontent.com/jaraco/jaraco.context/v6.1.2/README.rst
      title: jaraco.context 6.1.2 README.rst
      published: null
      accessed: 2026-12-29
      quote: "``tarball`` will download a tarball, extract it, change directory, yield, then clean up after."
    - url: https://raw.githubusercontent.com/jaraco/jaraco.context/v6.1.2/jaraco/context/__init__.py
      title: jaraco.context 6.1.2 __init__.py
      published: null
      accessed: 2026-12-29
      quote: Get a URL to a tarball, download, extract, yield, then clean up.
    - url: https://raw.githubusercontent.com/jaraco/jaraco.context/v6.1.2/.pre-commit-config.yaml
      title: jaraco.context 6.1.2 .pre-commit-config.yaml
      published: null
      accessed: 2026-12-29
      quote: "repo: https://github.com/astral-sh/ruff-pre-commit"
summary: The archive helper can download remote content. HTTPS key exchange and certificate signatures remain unknown.
last_verified: 2026-12-29
confidence: unverified
upstream_url: https://github.com/jaraco/jaraco.context
dependencies:
  - target: pypi/backports-tarfile
    constraint: ; python_version < "3.12"
    usage: possible
    source: https://pypi.org/pypi/jaraco-context/6.1.2/json
    basis: declared
  - target: pypi/furo
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/jaraco-context/6.1.2/json
    basis: declared
    phase: build
  - target: pypi/jaraco-packaging
    constraint: '>=9.3; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-context/6.1.2/json
    basis: declared
    phase: build
  - target: pypi/jaraco-test
    constraint: '>=5.6.0; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-context/6.1.2/json
    basis: declared
    phase: build
  - target: pypi/jaraco-tidelift
    constraint: '>=1.4; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-context/6.1.2/json
    basis: declared
    phase: build
  - target: pypi/portend
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/jaraco-context/6.1.2/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: '!=8.1.*,>=6; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-context/6.1.2/json
    basis: declared
    phase: build
  - target: pypi/pytest-checkdocs
    constraint: '>=2.14; extra == "check"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-context/6.1.2/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: ; extra == "cover"
    usage: possible
    source: https://pypi.org/pypi/jaraco-context/6.1.2/json
    basis: declared
    phase: build
  - target: pypi/pytest-enabler
    constraint: '>=3.4; extra == "enabler"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-context/6.1.2/json
    basis: declared
    phase: build
  - target: pypi/pytest-mypy
    constraint: '>=1.0.1; platform_python_implementation != "PyPy" and extra == "type"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-context/6.1.2/json
    basis: declared
    phase: build
  - target: pypi/pytest-ruff
    constraint: '>=0.2.1; sys_platform != "cygwin" and extra == "check"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-context/6.1.2/json
    basis: declared
    phase: build
  - target: pypi/rst-linker
    constraint: '>=1.9; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-context/6.1.2/json
    basis: declared
    phase: build
  - target: pypi/sphinx
    constraint: '>=3.5; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/jaraco-context/6.1.2/json
    basis: declared
    phase: build
  - target: pypi/sphinx-lint
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/jaraco-context/6.1.2/json
    basis: declared
    phase: build
---

The archive helper can download remote content. HTTPS key exchange and certificate signatures remain unknown.

The [archive helper](https://raw.githubusercontent.com/jaraco/jaraco.context/v6.1.2/jaraco/context/__init__.py) uses Python’s URL library. The [development hook configuration](https://raw.githubusercontent.com/jaraco/jaraco.context/v6.1.2/.pre-commit-config.yaml) also references a remote repository.
