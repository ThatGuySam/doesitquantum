---
schema_version: 3
description: Fundamental algorithms for scientific computing in Python.
description_source: https://pypi.org/pypi/scipy/json
latest_known_version: 1.18.1
latest_known_version_source: https://pypi.org/pypi/scipy/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: pypi/scipy
dependencies:
  - target: pypi/array-api-strict
    constraint: '>=2.3.1; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/asv
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/click
    constraint: <8.3.0; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/cython
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/cython-lint
    constraint: '>=0.12.2; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/gmpy2
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/hypothesis
    constraint: '>=6.30; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/intersphinx-registry
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/jupyterlite-pyodide-kernel
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/jupyterlite-sphinx
    constraint: '>=0.19.1; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/jupytext
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/linkify-it-py
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/matplotlib
    constraint: '>=3.5; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/meson
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/mpmath
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/mypy
    constraint: ==1.19.1; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/myst-nb
    constraint: '>=1.2.0; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/ninja
    constraint: ; sys_platform != "emscripten" and extra == "test"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/numpy
    constraint: <2.8,>=2.0.0
    usage: runtime
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
  - target: pypi/numpydoc
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/pooch
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/pooch
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/pycodestyle
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/pydata-sphinx-theme
    constraint: '>=0.15.2; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/pyrefly
    constraint: ==0.63.0; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: '>=8.0.0; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-timeout
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-xdist
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/ruff
    constraint: '>=0.12.0; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/scikit-umfpack
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/scipy-doctest
    constraint: '>=2.0.0; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/sphinx
    constraint: <8.2.0,>=5.0.0; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/sphinx-copybutton
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/sphinx-design
    constraint: '>=0.4.0; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/spin
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/tabulate
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/threadpoolctl
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/types-psutil
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
  - target: pypi/typing-extensions
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/scipy/1.18.1/json
    basis: declared
    phase: build
id: "scipy"
name: "scipy"
kind: "package"
ecosystem: "pypi"
vendor: "scipy"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/scipy/json"
      title: "PyPI publisher metadata for scipy"
      published: null
      accessed: "2026-12-03"
      quote: "Fundamental algorithms for scientific computing in Python"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/scipy/json"
      title: "PyPI publisher metadata for scipy"
      published: null
      accessed: "2026-12-03"
      quote: "Fundamental algorithms for scientific computing in Python"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-24"
confidence: "primary"
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/scipy/scipy/v1.18.1/scipy/datasets/_fetchers.py
    title: SciPy 1.18.1 dataset downloader
    published: null
    accessed: 2026-12-24
    quote: "downloader = pooch.HTTPDownloader("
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
    label: Optional dataset downloads
    operation: tls
    plane: data
    applies_when: An application invokes scipy.datasets to fetch a dataset over HTTPS with Pooch installed.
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
        target: pypi/pooch
        version_constraint: SciPy 1.18.1 with Pooch installed
        applies_when: An application invokes scipy.datasets to fetch a dataset over HTTPS with Pooch installed.
        feature: Optional dataset downloads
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
        target: pypi/pooch
        version_constraint: SciPy 1.18.1 with Pooch installed
        applies_when: An application invokes scipy.datasets to fetch a dataset over HTTPS with Pooch installed.
        feature: Optional dataset downloads
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

No public-key cryptography in the package’s documented role.

SciPy 1.18.1 uses [Pooch’s HTTP downloader](https://raw.githubusercontent.com/scipy/scipy/v1.18.1/scipy/datasets/_fetchers.py) for dataset requests.
