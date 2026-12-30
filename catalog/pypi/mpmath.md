---
schema_version: 3
description: Python library for arbitrary-precision floating-point arithmetic.
description_source: https://pypi.org/pypi/mpmath/json
latest_known_version: 1.4.1
latest_known_version_source: https://pypi.org/pypi/mpmath/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Arbitrary-precision arithmetic; pure computation.
aliases: []
registry: pypi/mpmath
id: mpmath
name: mpmath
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
summary: Arbitrary-precision arithmetic; pure computation.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/mpmath/mpmath
dependencies:
  - target: pypi/build
    constraint: ; extra == "develop"
    usage: possible
    source: https://pypi.org/pypi/mpmath/1.4.1/json
    basis: declared
  - target: pypi/diff-cover
    constraint: ; extra == "ci"
    usage: possible
    source: https://pypi.org/pypi/mpmath/1.4.1/json
    basis: declared
  - target: pypi/flake518
    constraint: '>=1.5; extra == "develop"'
    usage: possible
    source: https://pypi.org/pypi/mpmath/1.4.1/json
    basis: declared
  - target: pypi/gmpy2
    constraint: '>=2.3; extra == "gmpy2"'
    usage: possible
    source: https://pypi.org/pypi/mpmath/1.4.1/json
    basis: declared
  - target: pypi/hypothesis
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/mpmath/1.4.1/json
    basis: declared
    phase: build
  - target: pypi/ipython
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/mpmath/1.4.1/json
    basis: declared
    phase: build
  - target: pypi/matplotlib
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/mpmath/1.4.1/json
    basis: declared
    phase: build
  - target: pypi/matplotlib
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/mpmath/1.4.1/json
    basis: declared
    phase: build
  - target: pypi/mpmath
    constraint: '[gmpy2]; extra == "gmpy"'
    usage: possible
    source: https://pypi.org/pypi/mpmath/1.4.1/json
    basis: declared
  - target: pypi/mpmath
    constraint: '[tests]; extra == "develop"'
    usage: possible
    source: https://pypi.org/pypi/mpmath/1.4.1/json
    basis: declared
  - target: pypi/numpy
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/mpmath/1.4.1/json
    basis: declared
    phase: build
  - target: pypi/packaging
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/mpmath/1.4.1/json
    basis: declared
    phase: build
  - target: pypi/pexpect
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/mpmath/1.4.1/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: '>=6; extra == "tests"'
    usage: possible
    source: https://pypi.org/pypi/mpmath/1.4.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: '>=7; extra == "develop"'
    usage: possible
    source: https://pypi.org/pypi/mpmath/1.4.1/json
    basis: declared
  - target: pypi/pytest-timeout
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/mpmath/1.4.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-xdist
    constraint: ; extra == "ci"
    usage: possible
    source: https://pypi.org/pypi/mpmath/1.4.1/json
    basis: declared
  - target: pypi/python-gmp
    constraint: ; extra == "gmp"
    usage: possible
    source: https://pypi.org/pypi/mpmath/1.4.1/json
    basis: declared
  - target: pypi/sphinx
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/mpmath/1.4.1/json
    basis: declared
    phase: build
  - target: pypi/sphinxcontrib-autoprogram
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/mpmath/1.4.1/json
    basis: declared
    phase: build
  - target: pypi/wheel
    constraint: ; extra == "develop"
    usage: possible
    source: https://pypi.org/pypi/mpmath/1.4.1/json
    basis: declared
---

Arbitrary-precision arithmetic; pure computation.
