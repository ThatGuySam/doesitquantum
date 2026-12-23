---
schema_version: 3
description: A set of python modules for machine learning and data mining.
description_source: https://pypi.org/pypi/scikit-learn/json
latest_known_version: 1.10.0
latest_known_version_source: https://pypi.org/pypi/scikit-learn/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The dataset utilities can download data over HTTPS.
aliases: []
registry: pypi/scikit-learn
id: scikit-learn
name: scikit-learn
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The dataset utilities can download data over HTTPS.
last_verified: 2026-12-23
confidence: unverified
upstream_url: https://github.com/scikit-learn/scikit-learn
dependencies:
  - target: pypi/joblib
    constraint: ">=1.4.0"
    usage: runtime
    source: https://pypi.org/pypi/scikit-learn/1.10.0/json
    basis: declared
  - target: pypi/narwhals
    constraint: ">=2.0.1"
    usage: runtime
    source: https://pypi.org/pypi/scikit-learn/1.10.0/json
    basis: declared
  - target: pypi/numpy
    constraint: ">=1.26.3"
    usage: runtime
    source: https://pypi.org/pypi/scikit-learn/1.10.0/json
    basis: declared
  - target: pypi/scipy
    constraint: ">=1.12.0"
    usage: runtime
    source: https://pypi.org/pypi/scikit-learn/1.10.0/json
    basis: declared
  - target: pypi/threadpoolctl
    constraint: ">=3.5.0"
    usage: runtime
    source: https://pypi.org/pypi/scikit-learn/1.10.0/json
    basis: declared
  - target: runtime/python
    constraint: 1.10.0 dataset downloads with an HTTPS URL under CPython
    basis: inferred
    phase: runtime
    usage: possible
    source: https://raw.githubusercontent.com/scikit-learn/scikit-learn/1.10.0/sklearn/datasets/_base.py
---

The dataset utilities can download data over HTTPS.

The [scikit-learn 1.10.0 dataset downloads](https://raw.githubusercontent.com/scikit-learn/scikit-learn/1.10.0/sklearn/datasets/_base.py) source, accessed 2026-12-23, calls `urlretrieve(remote.url, temp_file_path)`. The Python runtime handles TLS for HTTPS downloads.
