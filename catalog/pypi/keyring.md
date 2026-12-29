---
schema_version: 3
description: The keyring package gives Python applications access to system keyring services.
description_source: https://pypi.org/pypi/keyring/25.7.0/json
latest_known_version: 25.7.0
latest_known_version_source: https://pypi.org/pypi/keyring/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: dependency
  reason: The selected system backend determines how the keyring service protects its data.
aliases: []
registry: pypi/keyring
id: keyring
name: keyring
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The operating system and selected backend determine how the client communicates with the keyring service.
  sources:
    - url: https://raw.githubusercontent.com/jaraco/keyring/v25.7.0/README.rst
      title: keyring 25.7.0 README.rst
      published: null
      accessed: 2026-12-29
      quote: |-
        The
        library will attempt to
        automatically choose the most suitable backend for the current
        environment.
    - url: https://raw.githubusercontent.com/jaraco/keyring/v25.7.0/README.rst
      title: keyring 25.7.0 README.rst
      published: null
      accessed: 2026-12-29
      quote: GNOME (requires `secretstorage <https://pypi.python.org/pypi/secretstorage>`_)
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The selected backend controls service authentication.
  sources:
    - url: https://raw.githubusercontent.com/jaraco/keyring/v25.7.0/README.rst
      title: keyring 25.7.0 README.rst
      published: null
      accessed: 2026-12-29
      quote: |-
        The
        library will attempt to
        automatically choose the most suitable backend for the current
        environment.
    - url: https://raw.githubusercontent.com/jaraco/keyring/v25.7.0/README.rst
      title: keyring 25.7.0 README.rst
      published: null
      accessed: 2026-12-29
      quote: GNOME (requires `secretstorage <https://pypi.python.org/pypi/secretstorage>`_)
summary: Keyring delegates storage to a backend. The backend and platform need separate review for key exchange and signatures.
last_verified: 2026-12-29
confidence: primary
upstream_url: https://github.com/jaraco/keyring
dependencies:
  - target: pypi/furo
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/keyring/25.7.0/json
    basis: declared
    phase: build
  - target: pypi/importlib-metadata
    constraint: '>=4.11.4; python_version < "3.12"'
    usage: possible
    source: https://pypi.org/pypi/keyring/25.7.0/json
    basis: declared
  - target: pypi/jaraco-classes
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/keyring/25.7.0/json
    basis: declared
  - target: pypi/jaraco-context
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/keyring/25.7.0/json
    basis: declared
  - target: pypi/jaraco-functools
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/keyring/25.7.0/json
    basis: declared
  - target: pypi/jaraco-packaging
    constraint: '>=9.3; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/keyring/25.7.0/json
    basis: declared
    phase: build
  - target: pypi/jaraco-tidelift
    constraint: '>=1.4; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/keyring/25.7.0/json
    basis: declared
    phase: build
  - target: pypi/jeepney
    constraint: '>=0.4.2; sys_platform == "linux"'
    usage: possible
    source: https://pypi.org/pypi/keyring/25.7.0/json
    basis: declared
  - target: pypi/pyfakefs
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/keyring/25.7.0/json
    basis: declared
    phase: build
  - target: pypi/pygobject-stubs
    constraint: ; extra == "type"
    usage: possible
    source: https://pypi.org/pypi/keyring/25.7.0/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: '!=8.1.*,>=6; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/keyring/25.7.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-checkdocs
    constraint: '>=2.4; extra == "check"'
    usage: possible
    source: https://pypi.org/pypi/keyring/25.7.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: ; extra == "cover"
    usage: possible
    source: https://pypi.org/pypi/keyring/25.7.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-enabler
    constraint: '>=3.4; extra == "enabler"'
    usage: possible
    source: https://pypi.org/pypi/keyring/25.7.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-mypy
    constraint: '>=1.0.1; extra == "type"'
    usage: possible
    source: https://pypi.org/pypi/keyring/25.7.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-ruff
    constraint: '>=0.2.1; sys_platform != "cygwin" and extra == "check"'
    usage: possible
    source: https://pypi.org/pypi/keyring/25.7.0/json
    basis: declared
    phase: build
  - target: pypi/pywin32-ctypes
    constraint: '>=0.2.0; sys_platform == "win32"'
    usage: possible
    source: https://pypi.org/pypi/keyring/25.7.0/json
    basis: declared
  - target: pypi/rst-linker
    constraint: '>=1.9; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/keyring/25.7.0/json
    basis: declared
    phase: build
  - target: pypi/secretstorage
    constraint: '>=3.2; sys_platform == "linux"'
    usage: possible
    source: https://pypi.org/pypi/keyring/25.7.0/json
    basis: declared
  - target: pypi/shtab
    constraint: ; extra == "type"
    usage: possible
    source: https://pypi.org/pypi/keyring/25.7.0/json
    basis: declared
    phase: build
  - target: pypi/shtab
    constraint: '>=1.1.0; extra == "completion"'
    usage: possible
    source: https://pypi.org/pypi/keyring/25.7.0/json
    basis: declared
    relationship: context
    scope: Optional shell completion support for the command line.
  - target: pypi/sphinx
    constraint: '>=3.5; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/keyring/25.7.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx-lint
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/keyring/25.7.0/json
    basis: declared
    phase: build
  - target: pypi/types-pywin32
    constraint: ; extra == "type"
    usage: possible
    source: https://pypi.org/pypi/keyring/25.7.0/json
    basis: declared
    phase: build
---

Keyring delegates storage to a backend. The backend and platform need separate review for key exchange and signatures.

Keyring can select a backend automatically or use one explicitly configured by the application. The documented Secret Service backend uses SecretStorage on Linux.
