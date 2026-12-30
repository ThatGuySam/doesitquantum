---
schema_version: 3
description: Python package for creating and manipulating graphs and networks.
description_source: https://pypi.org/pypi/networkx/json
latest_known_version: "3.7"
latest_known_version_source: https://pypi.org/pypi/networkx/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Graph data structures and algorithms; pure computation.
aliases: []
registry: pypi/networkx
id: networkx
name: networkx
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
summary: Graph data structures and algorithms; pure computation.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/networkx/networkx
dependencies:
  - target: pypi/asv
    constraint: '>=0.6.5; extra == "benchmarking"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/build
    constraint: '>=0.10; extra == "release"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/cairocffi
    constraint: '>=1.7; extra == "example"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/changelist
    constraint: ==0.5; extra == "release"
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/contextily
    constraint: '>=1.6; extra == "example"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/hiveplotlib
    constraint: '>=0.28; extra == "example"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/igraph
    constraint: '>=0.11; extra == "example"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/intersphinx-registry
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
    phase: build
  - target: pypi/iplotx
    constraint: '>=0.9.0; extra == "example"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/lxml
    constraint: '>=4.6; extra == "extra"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/matplotlib
    constraint: '>=3.10; extra == "default"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/momepy
    constraint: '>=0.7.2; extra == "example"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/mypy
    constraint: '>=1.15; extra == "developer"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/myst-nb
    constraint: '>=1.1; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
    phase: build
  - target: pypi/numpy
    constraint: '>=2.2; extra == "default"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/numpydoc
    constraint: '>=1.8.0; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
    phase: build
  - target: pypi/osmnx
    constraint: '>=2.0.0; extra == "example"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/pandas
    constraint: '>=2.3; extra == "default"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/pillow
    constraint: '>=10; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
    phase: build
  - target: pypi/pre-commit
    constraint: '>=4.1; extra == "developer"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/py-rattler
    constraint: <0.22,>=0.21; extra == "benchmarking"
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/pydata-sphinx-theme
    constraint: '>=0.16; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
    phase: build
  - target: pypi/pydot
    constraint: '>=3.0.1; extra == "extra"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/pygraphviz
    constraint: '>=2.0; extra == "extra"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/pytest
    constraint: '>=7.2; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: '>=4.0; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
    phase: build
  - target: pypi/pytest-mpl
    constraint: ; extra == "test-extras"
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/pytest-randomly
    constraint: ; extra == "test-extras"
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/pytest-xdist
    constraint: '>=3.0; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
    phase: build
  - target: pypi/scikit-learn
    constraint: '>=1.6; extra == "example"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/scipy
    constraint: '>=1.15; extra == "default"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/seaborn
    constraint: '>=0.13; extra == "example"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/sphinx
    constraint: '>=8.0; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
    phase: build
  - target: pypi/sphinx-gallery
    constraint: '>=0.18; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
    phase: build
  - target: pypi/sympy
    constraint: '>=1.10; extra == "extra"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/texext
    constraint: '>=0.6.7; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
    phase: build
  - target: pypi/twine
    constraint: '>=4.0; extra == "release"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/virtualenv
    constraint: ; extra == "benchmarking"
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
  - target: pypi/wheel
    constraint: '>=0.40; extra == "release"'
    usage: possible
    source: https://pypi.org/pypi/networkx/3.7/json
    basis: declared
---

Graph data structures and algorithms; pure computation.
