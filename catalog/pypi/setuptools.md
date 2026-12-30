---
schema_version: 3
description: Most extensible Python build backend with support for C/C++ extension modules.
description_source: https://pypi.org/pypi/setuptools/json
latest_known_version: 84.2.1
latest_known_version_source: https://pypi.org/pypi/setuptools/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: pypi/setuptools
dependencies:
  - target: pypi/build
    constraint: '[virtualenv]>=1.0.3; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/filelock
    constraint: '>=3.4.0; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/furo
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/importlib-metadata
    constraint: '>=6; python_version < "3.10" and extra == "core"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
  - target: pypi/importlib-metadata
    constraint: '>=7.0.2; python_version < "3.10" and extra == "type"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
  - target: pypi/ini2toml
    constraint: '[lite]>=0.14; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/jaraco-develop
    constraint: '>=7.21; (python_version >= "3.9" and sys_platform != "cygwin") and extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/jaraco-develop
    constraint: '>=7.21; sys_platform != "cygwin" and extra == "type"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
  - target: pypi/jaraco-envs
    constraint: '>=2.2; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/jaraco-functools
    constraint: '>=4; extra == "core"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
  - target: pypi/jaraco-packaging
    constraint: '>=9.3; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/jaraco-path
    constraint: '>=3.7.2; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/jaraco-test
    constraint: '>=5.5; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/jaraco-text
    constraint: '>=3.7; extra == "core"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
  - target: pypi/jaraco-tidelift
    constraint: '>=1.4; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/more-itertools
    constraint: ; extra == "core"
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
  - target: pypi/more-itertools
    constraint: '>=8.8; extra == "core"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
  - target: pypi/mypy
    constraint: ==1.18.*; extra == "type"
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
  - target: pypi/packaging
    constraint: '>=26.3; extra == "core"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
  - target: pypi/packaging
    constraint: '>=26.3; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/pip
    constraint: '>=19.1; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/pygments-github-lexers
    constraint: ==0.0.5; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/pyproject-hooks
    constraint: '!=1.1; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/pyproject-hooks
    constraint: '!=1.1; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: '!=8.1.*,>=6; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-checkdocs
    constraint: '>=2.14; extra == "check"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
  - target: pypi/pytest-cov
    constraint: ; extra == "cover"
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
  - target: pypi/pytest-enabler
    constraint: '>=3.4; extra == "enabler"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
  - target: pypi/pytest-home
    constraint: '>=0.5; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-mypy
    constraint: '>=1.0.1; platform_python_implementation != "PyPy" and extra == "type"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
  - target: pypi/pytest-perf
    constraint: ; sys_platform != "cygwin" and extra == "test"
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-ruff
    constraint: '>=0.2.1; sys_platform != "cygwin" and extra == "check"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
  - target: pypi/pytest-subprocess
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-timeout
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-xdist
    constraint: '>=3; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/rst-linker
    constraint: '>=1.9; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/ruff
    constraint: '>=0.13.0; sys_platform != "cygwin" and extra == "check"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
  - target: pypi/sphinx
    constraint: '>=3.5; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/sphinx-favicon
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/sphinx-inline-tabs
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/sphinx-lint
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/sphinx-notfound-page
    constraint: <2,>=1; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/sphinx-reredirects
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/sphinxcontrib-towncrier
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/tomli
    constraint: '>=2.0.1; python_version < "3.11" and extra == "core"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
  - target: pypi/tomli-w
    constraint: '>=1.0.0; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/towncrier
    constraint: <24.7; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/virtualenv
    constraint: '>=13.0.0; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
  - target: pypi/wheel
    constraint: '>=0.43.0; extra == "core"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
  - target: pypi/wheel
    constraint: '>=0.44.0; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/setuptools/84.2.1/json
    basis: declared
    phase: build
id: "setuptools"
name: "setuptools"
kind: "package"
ecosystem: "pypi"
vendor: "pypa"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/setuptools/json"
      title: "PyPI publisher metadata for setuptools"
      published: null
      accessed: "2026-12-03"
      quote: "Most extensible Python build backend with support for C/C++ extension modules"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/setuptools/json"
      title: "PyPI publisher metadata for setuptools"
      published: null
      accessed: "2026-12-03"
      quote: "Most extensible Python build backend with support for C/C++ extension modules"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-10"
confidence: "primary"
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/pypa/setuptools/v84.2.1/setuptools/installer.py
    title: setuptools 84.2.1 build dependency fetch
    published: null
    accessed: 2026-12-10
    quote: Use pip/wheel to fetch/build a wheel.
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: No public-key cryptography in the package’s documented role.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: Build dependency downloads using the legacy installer
    operation: tls
    plane: data
    applies_when: A build triggers setuptools fetch_build_eggs and the pip subprocess downloads a wheel or source from an HTTPS index.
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
        version_constraint: setuptools 84.2.1 legacy setup requirements
        applies_when: A build triggers setuptools fetch_build_eggs and the pip subprocess downloads a wheel or source from an HTTPS index.
        feature: Build dependency downloads using the legacy installer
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
        version_constraint: setuptools 84.2.1 legacy setup requirements
        applies_when: A build triggers setuptools fetch_build_eggs and the pip subprocess downloads a wheel or source from an HTTPS index.
        feature: Build dependency downloads using the legacy installer
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

No public-key cryptography in the package’s documented role.
