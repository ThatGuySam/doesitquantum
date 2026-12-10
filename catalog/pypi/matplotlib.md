---
schema_version: 3
description: Python plotting package.
description_source: https://pypi.org/pypi/matplotlib/json
latest_known_version: 3.11.2
latest_known_version_source: https://pypi.org/pypi/matplotlib/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: A Matplotlib source build can download FreeType and Qhull when local copies are unavailable.
  phase: build
aliases: []
registry: pypi/matplotlib
id: matplotlib
name: matplotlib
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: This applies to source compilation with dependency downloads enabled. A wheel install takes a different path.
  sources:
    - url: https://matplotlib.org/stable/install/dependencies.html
      title: matplotlib 3.11.2 network behavior
      accessed: 2026-12-10
      published: null
      quote: By default, Matplotlib downloads and builds its own copies of Qhull and FreeType.
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Public-key authentication for this path has not been assessed.
  sources: []
summary: A Matplotlib source build can download FreeType and Qhull when local copies are unavailable.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/matplotlib/matplotlib
dependencies:
  - target: pypi/contourpy
    constraint: ">=1.0.1"
    usage: runtime
    source: https://pypi.org/pypi/matplotlib/3.11.2/json
    basis: declared
  - target: pypi/cycler
    constraint: ">=0.10"
    usage: runtime
    source: https://pypi.org/pypi/matplotlib/3.11.2/json
    basis: declared
  - target: pypi/fonttools
    constraint: ">=4.28.2"
    usage: runtime
    source: https://pypi.org/pypi/matplotlib/3.11.2/json
    basis: declared
  - target: pypi/kiwisolver
    constraint: ">=1.3.1"
    usage: runtime
    source: https://pypi.org/pypi/matplotlib/3.11.2/json
    basis: declared
  - target: pypi/numpy
    constraint: ">=1.25"
    usage: runtime
    source: https://pypi.org/pypi/matplotlib/3.11.2/json
    basis: declared
  - target: pypi/packaging
    constraint: ">=20.0"
    usage: runtime
    source: https://pypi.org/pypi/matplotlib/3.11.2/json
    basis: declared
  - target: pypi/pillow
    constraint: ">=9"
    usage: runtime
    source: https://pypi.org/pypi/matplotlib/3.11.2/json
    basis: declared
  - target: pypi/pyparsing
    constraint: ">=3"
    usage: runtime
    source: https://pypi.org/pypi/matplotlib/3.11.2/json
    basis: declared
  - target: pypi/python-dateutil
    constraint: ">=2.7"
    usage: runtime
    source: https://pypi.org/pypi/matplotlib/3.11.2/json
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/matplotlib/matplotlib/v3.11.2/pyproject.toml
    title: Matplotlib 3.11.2 source build manifest
    published: null
    accessed: 2026-12-10
    quote: build-backend = "mesonpy"
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: A Matplotlib source build can download FreeType and Qhull when local copies are unavailable.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: This applies to source compilation with dependency downloads enabled. A wheel install takes a different path.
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
    label: Matplotlib source build dependency downloads
    operation: tls
    plane: data
    applies_when: When building Matplotlib from source with the meson-python backend and HTTPS downloads for bundled subprojects such as FreeType are enabled.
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
        target: pypi/meson-python
        version_constraint: Declared PEP 517 build backend in Matplotlib 3.11.2
        applies_when: When building Matplotlib from source with the meson-python backend and HTTPS downloads for bundled subprojects such as FreeType are enabled.
        feature: Matplotlib source build dependency downloads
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
        target: pypi/meson-python
        version_constraint: Declared PEP 517 build backend in Matplotlib 3.11.2
        applies_when: When building Matplotlib from source with the meson-python backend and HTTPS downloads for bundled subprojects such as FreeType are enabled.
        feature: Matplotlib source build dependency downloads
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

A Matplotlib source build can download FreeType and Qhull when local copies are unavailable.

This applies to source compilation with dependency downloads enabled. A wheel install takes a different path.
