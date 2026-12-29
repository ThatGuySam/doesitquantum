---
schema_version: 3
description: GitPython gives Python applications access to Git repositories and remote operations.
description_source: https://pypi.org/pypi/gitpython/3.2.1/json
latest_known_version: 3.2.1
latest_known_version_source: https://pypi.org/pypi/gitpython/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The library supports fetching, pulling and pushing changes through Git remotes.
aliases: []
registry: pypi/gitpython
id: gitpython
name: GitPython
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The remote URL and the installed Git transport determine which key exchange applies.
  sources:
    - url: https://raw.githubusercontent.com/gitpython-developers/GitPython/3.2.1/doc/source/tutorial.rst
      title: GitPython 3.2.1 doc/source/tutorial.rst
      published: null
      accessed: 2026-12-29
      quote: :class:`Remotes <git.remote.Remote>` allow to handle fetch, pull and push operations
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Remote authentication depends on the selected Git transport and its peer.
  sources:
    - url: https://raw.githubusercontent.com/gitpython-developers/GitPython/3.2.1/doc/source/tutorial.rst
      title: GitPython 3.2.1 doc/source/tutorial.rst
      published: null
      accessed: 2026-12-29
      quote: :class:`Remotes <git.remote.Remote>` allow to handle fetch, pull and push operations
summary: Remote operations use the configured Git transport. Key exchange and remote authentication signatures remain unknown.
last_verified: 2026-12-29
confidence: unverified
upstream_url: https://github.com/gitpython-developers/GitPython
dependencies:
  - target: pypi/basedpyright
    constraint: ==1.39.9; (python_version >= "3.9" and sys_platform != "cygwin") and extra == "test"
    usage: possible
    source: https://pypi.org/pypi/gitpython/3.2.1/json
    basis: declared
    phase: build
  - target: pypi/coverage
    constraint: '[toml]; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/gitpython/3.2.1/json
    basis: declared
    phase: build
  - target: pypi/ddt
    constraint: '!=1.4.3,>=1.1.1; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/gitpython/3.2.1/json
    basis: declared
    phase: build
  - target: pypi/gitdb
    constraint: <5,>=4.0.1
    usage: runtime
    source: https://pypi.org/pypi/gitpython/3.2.1/json
    basis: declared
  - target: pypi/mock
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/gitpython/3.2.1/json
    basis: declared
    phase: build
  - target: pypi/mypy
    constraint: ==1.18.2; python_version >= "3.9" and extra == "test"
    usage: possible
    source: https://pypi.org/pypi/gitpython/3.2.1/json
    basis: declared
    phase: build
  - target: pypi/pre-commit
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/gitpython/3.2.1/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: '>=7.3.1; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/gitpython/3.2.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/gitpython/3.2.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-instafail
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/gitpython/3.2.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-mock
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/gitpython/3.2.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-sugar
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/gitpython/3.2.1/json
    basis: declared
    phase: build
  - target: pypi/typing-extensions
    constraint: ; python_version < "3.11" and extra == "test"
    usage: possible
    source: https://pypi.org/pypi/gitpython/3.2.1/json
    basis: declared
    phase: build
  - target: pypi/typing-extensions
    constraint: '>=3.10.0.2; python_version < "3.10"'
    usage: possible
    source: https://pypi.org/pypi/gitpython/3.2.1/json
    basis: declared
---

Remote operations use the configured Git transport. Key exchange and remote authentication signatures remain unknown.

This assessment covers remote transfers. Commit and tag signatures require a separate review.
