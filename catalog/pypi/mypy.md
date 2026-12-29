---
schema_version: 3
description: Optional static typing for Python.
description_source: https://pypi.org/pypi/mypy/json
latest_known_version: 2.5.0
latest_known_version_source: https://pypi.org/pypi/mypy/json
latest_known_version_checked: 2026-12-17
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
    - url: https://raw.githubusercontent.com/python/mypy/v2.5.0/mypy/main.py
      title: mypy 2.5.0 network behavior
      accessed: 2026-12-18
      published: null
      quote: cmd = [options.python_executable, "-m", "pip", "install"] + packages
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Public-key authentication for this path has not been assessed.
  sources: []
summary: During development, the install-types option invokes pip to retrieve missing type stubs when an index is needed.
last_verified: 2026-12-18
confidence: primary
upstream_url: https://github.com/python/mypy
dependencies:
  - target: pypi/ast-serialize
    constraint: <1.0.0,>=0.13.1
    usage: runtime
    source: https://pypi.org/pypi/mypy/2.5.0/json
    basis: declared
  - target: pypi/librt
    constraint: '>=0.17.0; platform_python_implementation != "PyPy"'
    usage: possible
    source: https://pypi.org/pypi/mypy/2.5.0/json
    basis: declared
  - target: pypi/lxml
    constraint: ; extra == "reports"
    usage: possible
    source: https://pypi.org/pypi/mypy/2.5.0/json
    basis: declared
  - target: pypi/meteorjson
    constraint: ; extra == "faster-cache"
    usage: possible
    source: https://pypi.org/pypi/mypy/2.5.0/json
    basis: declared
  - target: pypi/mypy-extensions
    constraint: ">=1.2.0"
    usage: runtime
    source: https://pypi.org/pypi/mypy/2.5.0/json
    basis: declared
  - target: pypi/pathspec
    constraint: ">=1.0.0"
    usage: runtime
    source: https://pypi.org/pypi/mypy/2.5.0/json
    basis: declared
  - target: pypi/pip
    constraint: ; extra == "install-types"
    usage: possible
    source: https://pypi.org/pypi/mypy/2.5.0/json
    basis: declared
  - target: pypi/psutil
    constraint: '>=4.0; extra == "dmypy"'
    usage: possible
    source: https://pypi.org/pypi/mypy/2.5.0/json
    basis: declared
  - target: pypi/setuptools
    constraint: '>=50; extra == "mypyc"'
    usage: possible
    source: https://pypi.org/pypi/mypy/2.5.0/json
    basis: declared
  - target: pypi/tomli
    constraint: '>=1.1.0; python_version < "3.11"'
    usage: possible
    source: https://pypi.org/pypi/mypy/2.5.0/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: '>=4.14.0; python_version >= "3.15"'
    usage: possible
    source: https://pypi.org/pypi/mypy/2.5.0/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: '>=4.6.0; python_version < "3.15"'
    usage: possible
    source: https://pypi.org/pypi/mypy/2.5.0/json
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/python/mypy/v2.5.0/mypy/main.py
    title: mypy 2.5.0 optional stub installation
    published: null
    accessed: 2026-12-18
    quote: cmd = [options.python_executable, "-m", "pip", "install"] + packages
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: During development, the install-types option invokes pip to retrieve missing type stubs when an index is needed.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: A type-check run that uses already-installed stubs can work offline.
        source_refs: []
      - role: client
        capability: signatures
        status: unknown
        note: Public-key authentication for this path has not been assessed.
        source_refs: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: Download missing type stubs
    operation: tls
    plane: data
    applies_when: The user runs mypy with --install-types and pip resolves missing stubs from an HTTPS package index.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: pypi/pip
        version_constraint: mypy 2.5.0 --install-types
        applies_when: The user runs mypy with --install-types and pip resolves missing stubs from an HTTPS package index.
        feature: Download missing type stubs
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: pypi/pip
        version_constraint: mypy 2.5.0 --install-types
        applies_when: The user runs mypy with --install-types and pip resolves missing stubs from an HTTPS package index.
        feature: Download missing type stubs
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

During development, the install-types option invokes pip to retrieve missing type stubs when an index is needed.

A type-check run that uses already-installed stubs can work offline.
