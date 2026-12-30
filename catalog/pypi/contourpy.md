---
schema_version: 3
description: Python library for calculating contours of 2D quadrilateral grids.
description_source: https://pypi.org/pypi/contourpy/json
latest_known_version: 1.4.0
latest_known_version_source: https://pypi.org/pypi/contourpy/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Contour computation over 2D grids; pure computation.
aliases: []
registry: pypi/contourpy
id: contourpy
name: contourpy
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
summary: Contour computation over 2D grids; pure computation.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/contourpy/contourpy
dependencies:
  - target: pypi/bokeh
    constraint: ; extra == "bokeh"
    usage: possible
    source: https://pypi.org/pypi/contourpy/1.4.0/json
    basis: declared
  - target: pypi/bokeh
    constraint: ; extra == "mypy"
    usage: possible
    source: https://pypi.org/pypi/contourpy/1.4.0/json
    basis: declared
  - target: pypi/contourpy
    constraint: '[bokeh,docs]; extra == "mypy"'
    usage: possible
    source: https://pypi.org/pypi/contourpy/1.4.0/json
    basis: declared
  - target: pypi/contourpy
    constraint: '[test-no-images]; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/contourpy/1.4.0/json
    basis: declared
    phase: build
  - target: pypi/docutils-stubs
    constraint: ; extra == "mypy"
    usage: possible
    source: https://pypi.org/pypi/contourpy/1.4.0/json
    basis: declared
  - target: pypi/matplotlib
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/contourpy/1.4.0/json
    basis: declared
    phase: build
  - target: pypi/mypy
    constraint: ==2.1.0; extra == "mypy"
    usage: possible
    source: https://pypi.org/pypi/contourpy/1.4.0/json
    basis: declared
  - target: pypi/myst-parser
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/contourpy/1.4.0/json
    basis: declared
    phase: build
  - target: pypi/numpy
    constraint: ">=2.0"
    usage: runtime
    source: https://pypi.org/pypi/contourpy/1.4.0/json
    basis: declared
  - target: pypi/pillow
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/contourpy/1.4.0/json
    basis: declared
    phase: build
  - target: pypi/pre-commit
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/contourpy/1.4.0/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: ; extra == "test-no-images"
    usage: possible
    source: https://pypi.org/pypi/contourpy/1.4.0/json
    basis: declared
  - target: pypi/pytest-cov
    constraint: ; extra == "test-no-images"
    usage: possible
    source: https://pypi.org/pypi/contourpy/1.4.0/json
    basis: declared
  - target: pypi/pytest-rerunfailures
    constraint: <16; extra == "test-no-images"
    usage: possible
    source: https://pypi.org/pypi/contourpy/1.4.0/json
    basis: declared
  - target: pypi/pytest-xdist
    constraint: ; extra == "test-no-images"
    usage: possible
    source: https://pypi.org/pypi/contourpy/1.4.0/json
    basis: declared
  - target: pypi/selenium
    constraint: ; extra == "bokeh"
    usage: possible
    source: https://pypi.org/pypi/contourpy/1.4.0/json
    basis: declared
  - target: pypi/sphinx
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/contourpy/1.4.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx-book-theme
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/contourpy/1.4.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx-copybutton
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/contourpy/1.4.0/json
    basis: declared
    phase: build
  - target: pypi/types-pillow
    constraint: ; extra == "mypy"
    usage: possible
    source: https://pypi.org/pypi/contourpy/1.4.0/json
    basis: declared
  - target: pypi/wurlitzer
    constraint: ; extra == "test-no-images"
    usage: possible
    source: https://pypi.org/pypi/contourpy/1.4.0/json
    basis: declared
---

Contour computation over 2D grids; pure computation.
