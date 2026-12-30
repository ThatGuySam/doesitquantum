---
schema_version: 3
description: Lightweight pipelining with Python functions.
description_source: https://pypi.org/pypi/joblib/json
latest_known_version: 1.6.0
latest_known_version_source: https://pypi.org/pypi/joblib/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Local caching and process/thread parallelism; distributed backends are optional third-party packages.
aliases: []
registry: pypi/joblib
id: joblib
name: joblib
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
summary: Local caching and process/thread parallelism; distributed backends are optional third-party packages.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/joblib/joblib
dependencies:
  - target: pypi/cloudpickle
    constraint: ">=3.0"
    usage: runtime
    source: https://pypi.org/pypi/joblib/1.6.0/json
    basis: declared
  - target: pypi/distributed
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/joblib/1.6.0/json
    basis: declared
    phase: build
  - target: pypi/distributed
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/joblib/1.6.0/json
    basis: declared
    phase: build
  - target: pypi/lz4
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/joblib/1.6.0/json
    basis: declared
    phase: build
  - target: pypi/lz4
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/joblib/1.6.0/json
    basis: declared
    phase: build
  - target: pypi/matplotlib
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/joblib/1.6.0/json
    basis: declared
    phase: build
  - target: pypi/memory-profiler
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/joblib/1.6.0/json
    basis: declared
    phase: build
  - target: pypi/numpy
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/joblib/1.6.0/json
    basis: declared
    phase: build
  - target: pypi/numpy
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/joblib/1.6.0/json
    basis: declared
    phase: build
  - target: pypi/numpydoc
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/joblib/1.6.0/json
    basis: declared
    phase: build
  - target: pypi/pandas
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/joblib/1.6.0/json
    basis: declared
    phase: build
  - target: pypi/psutil
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/joblib/1.6.0/json
    basis: declared
    phase: build
  - target: pypi/pydata-sphinx-theme
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/joblib/1.6.0/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/joblib/1.6.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-asyncio
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/joblib/1.6.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/joblib/1.6.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-run-parallel
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/joblib/1.6.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-timeout
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/joblib/1.6.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/joblib/1.6.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx-copybutton
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/joblib/1.6.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx-design
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/joblib/1.6.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx-gallery
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/joblib/1.6.0/json
    basis: declared
    phase: build
  - target: pypi/threadpoolctl
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/joblib/1.6.0/json
    basis: declared
    phase: build
  - target: pypi/tqdm
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/joblib/1.6.0/json
    basis: declared
    phase: build
---

Local caching and process/thread parallelism; distributed backends are optional third-party packages.
