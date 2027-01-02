---
schema_version: 3
description: Python Imaging Library (fork).
description_source: https://pypi.org/pypi/pillow/json
latest_known_version: 13.1.0
latest_known_version_source: https://pypi.org/pypi/pillow/json
latest_known_version_checked: 2027-01-02
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package decodes and transforms images from files and caller-owned streams.
aliases: []
registry: pypi/pillow
dependencies:
  - target: pypi/arro3-compute
    constraint: ; extra == "test-arrow"
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
  - target: pypi/arro3-core
    constraint: ; extra == "test-arrow"
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
  - target: pypi/coverage
    constraint: '>=7.4.2; extra == "tests"'
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
    phase: build
  - target: pypi/defusedxml
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
    phase: build
  - target: pypi/defusedxml
    constraint: ; extra == "xmp"
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
  - target: pypi/furo
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
    phase: build
  - target: pypi/markdown2
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
    phase: build
  - target: pypi/nanoarrow
    constraint: ; extra == "test-arrow"
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
  - target: pypi/olefile
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
    phase: build
  - target: pypi/olefile
    constraint: ; extra == "fpx"
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
  - target: pypi/olefile
    constraint: ; extra == "mic"
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
  - target: pypi/olefile
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
    phase: build
  - target: pypi/packaging
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
    phase: build
  - target: pypi/psutil
    constraint: ; (sys_platform == "linux" or sys_platform == "darwin") and extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
    phase: build
  - target: pypi/pyarrow
    constraint: ; extra == "test-arrow"
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
  - target: pypi/pytest
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-timeout
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-xdist
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
    phase: build
  - target: pypi/setuptools
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx
    constraint: '>=8.2; extra == "docs"'
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx-autobuild
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx-copybutton
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx-inline-tabs
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
    phase: build
  - target: pypi/sphinxext-opengraph
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
    phase: build
  - target: pypi/trove-classifiers
    constraint: '>=2024.10.12; extra == "tests"'
    usage: possible
    source: https://pypi.org/pypi/pillow/13.0.0/json
    basis: declared
    phase: build
id: "pillow"
name: "pillow"
kind: "package"
ecosystem: "pypi"
vendor: "python-pillow"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/pillow/json
      title: PyPI publisher metadata for pillow
      published: null
      accessed: 2026-12-03
      quote: Python Imaging Library (fork)
    - url: https://pypi.org/pypi/pillow/13.0.0/json
      title: Python package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Python Imaging Library (fork)
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/pillow/json
      title: PyPI publisher metadata for pillow
      published: null
      accessed: 2026-12-03
      quote: Python Imaging Library (fork)
    - url: https://pypi.org/pypi/pillow/13.0.0/json
      title: Python package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Python Imaging Library (fork)
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
