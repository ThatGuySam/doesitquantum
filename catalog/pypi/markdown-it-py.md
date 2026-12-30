---
schema_version: 3
description: Python port of markdown-it.
description_source: https://pypi.org/pypi/markdown-it-py/json
latest_known_version: 4.4.0
latest_known_version_source: https://pypi.org/pypi/markdown-it-py/json
latest_known_version_checked: 2026-12-17
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package parses caller-supplied Markdown.
aliases: []
registry: pypi/markdown-it-py
dependencies:
  - target: pypi/coverage
    constraint: ; extra == "coverage"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
  - target: pypi/flit-core
    constraint: <5,>=3.4; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
    phase: build
  - target: pypi/gprof2dot
    constraint: ; extra == "profiling"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
  - target: pypi/ipykernel
    constraint: ; extra == "rtd"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
  - target: pypi/jupyter-sphinx
    constraint: ; extra == "rtd"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
  - target: pypi/linkify-it-py
    constraint: <3,>=2.2.1; extra == "linkify"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
  - target: pypi/markdown
    constraint: ~=3.4; extra == "compare"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
  - target: pypi/markdown-it-pyrs
    constraint: ; extra == "compare"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
  - target: pypi/mdit-py-plugins
    constraint: '>=0.5.0; extra == "plugins"'
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
  - target: pypi/mdit-py-plugins
    constraint: '>=0.5.0; extra == "rtd"'
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
  - target: pypi/mdurl
    constraint: ~=0.1
    usage: runtime
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
  - target: pypi/mistletoe
    constraint: ~=1.0; extra == "compare"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
  - target: pypi/mistune
    constraint: ~=3.0; extra == "compare"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
  - target: pypi/myst-parser
    constraint: ; extra == "rtd"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
  - target: pypi/panflute
    constraint: <4.0,>=2.3; extra == "compare"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
  - target: pypi/psutil
    constraint: ; extra == "benchmarking"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
  - target: pypi/pytest
    constraint: ; extra == "benchmarking"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
  - target: pypi/pytest
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-benchmark
    constraint: ; extra == "benchmarking"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
  - target: pypi/pytest-cov
    constraint: ; extra == "coverage"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
  - target: pypi/pytest-regressions
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-timeout
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
    phase: build
  - target: pypi/pyyaml
    constraint: ; extra == "rtd"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
  - target: pypi/requests
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx
    constraint: ; extra == "rtd"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
  - target: pypi/sphinx-book-theme
    constraint: ~=1.0; extra == "rtd"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
  - target: pypi/sphinx-copybutton
    constraint: ; extra == "rtd"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
  - target: pypi/sphinx-design
    constraint: ; extra == "rtd"
    usage: possible
    source: https://pypi.org/pypi/markdown-it-py/4.4.0/json
    basis: declared
id: "markdown-it-py"
name: "markdown-it-py"
kind: "package"
ecosystem: "pypi"
vendor: "Project maintainers"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/markdown-it-py/json
      title: PyPI publisher metadata for markdown-it-py
      published: null
      accessed: 2026-12-03
      quote: Python port of markdown-it. Markdown parsing, done right!
    - url: https://pypi.org/pypi/markdown-it-py/4.3.0/json
      title: Python package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Python port of markdown-it. Markdown parsing, done right!
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/markdown-it-py/json
      title: PyPI publisher metadata for markdown-it-py
      published: null
      accessed: 2026-12-03
      quote: Python port of markdown-it. Markdown parsing, done right!
    - url: https://pypi.org/pypi/markdown-it-py/4.3.0/json
      title: Python package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Python port of markdown-it. Markdown parsing, done right!
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
