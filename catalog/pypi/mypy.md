---
schema_version: 3
description: Optional static typing for Python.
description_source: https://pypi.org/pypi/mypy/json
latest_known_version: 2.4.1
latest_known_version_source: https://pypi.org/pypi/mypy/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: During development, the install-types option invokes pip to retrieve missing type stubs when an index is needed.
  phase: build
aliases: []
registry: pypi/mypy
id: mypy
name: mypy
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: A type-check run that uses already-installed stubs can work offline.
  sources:
    - url: https://raw.githubusercontent.com/python/mypy/v2.4.1/mypy/main.py
      title: mypy 2.4.1 network behavior
      accessed: 2026-12-10
      published: null
      quote: cmd = [options.python_executable, "-m", "pip", "install"] + packages
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Public-key authentication for this path has not been assessed.
  sources: []
summary: During development, the install-types option invokes pip to retrieve missing type stubs when an index is needed.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/python/mypy
dependencies:
  - target: pypi/ast-serialize
    constraint: <1.0.0,>=0.12.1
    usage: runtime
    source: https://pypi.org/pypi/mypy/2.4.1/json
    basis: declared
  - target: pypi/librt
    constraint: '>=0.16.0; platform_python_implementation != "PyPy"'
    usage: runtime
    source: https://pypi.org/pypi/mypy/2.4.1/json
    basis: declared
  - target: pypi/lxml
    constraint: ; extra == "reports"
    usage: possible
    source: https://pypi.org/pypi/mypy/2.4.1/json
    basis: declared
  - target: pypi/mypy-extensions
    constraint: ">=1.0.0"
    usage: runtime
    source: https://pypi.org/pypi/mypy/2.4.1/json
    basis: declared
  - target: pypi/orjson
    constraint: ; extra == "faster-cache"
    usage: possible
    source: https://pypi.org/pypi/mypy/2.4.1/json
    basis: declared
  - target: pypi/pathspec
    constraint: ">=1.0.0"
    usage: runtime
    source: https://pypi.org/pypi/mypy/2.4.1/json
    basis: declared
  - target: pypi/pip
    constraint: ; extra == "install-types"
    usage: possible
    source: https://pypi.org/pypi/mypy/2.4.1/json
    basis: declared
  - target: pypi/psutil
    constraint: '>=4.0; extra == "dmypy"'
    usage: possible
    source: https://pypi.org/pypi/mypy/2.4.1/json
    basis: declared
  - target: pypi/setuptools
    constraint: '>=50; extra == "mypyc"'
    usage: possible
    source: https://pypi.org/pypi/mypy/2.4.1/json
    basis: declared
  - target: pypi/tomli
    constraint: '>=1.1.0; python_version < "3.11"'
    usage: runtime
    source: https://pypi.org/pypi/mypy/2.4.1/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: '>=4.14.0; python_version >= "3.15"'
    usage: runtime
    source: https://pypi.org/pypi/mypy/2.4.1/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: '>=4.6.0; python_version < "3.15"'
    usage: runtime
    source: https://pypi.org/pypi/mypy/2.4.1/json
    basis: declared
---

During development, the install-types option invokes pip to retrieve missing type stubs when an index is needed.

A type-check run that uses already-installed stubs can work offline.
