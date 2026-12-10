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
---

A Matplotlib source build can download FreeType and Qhull when local copies are unavailable.

This applies to source compilation with dependency downloads enabled. A wheel install takes a different path.
