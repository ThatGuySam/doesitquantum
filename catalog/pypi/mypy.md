---
schema_version: 3
description: Optional static typing for Python.
description_source: https://pypi.org/pypi/mypy/json
latest_known_version: 2.4.1
latest_known_version_source: https://pypi.org/pypi/mypy/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Static type checker; build/dev-time tooling (--install-types only shells out to pip).
aliases: []
registry: pypi/mypy
id: mypy
name: mypy
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Static type checker; build/dev-time tooling (--install-types only shells out to pip).
last_verified: 2026-12-09
confidence: unverified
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

Static type checker; build/dev-time tooling (--install-types only shells out to pip).
