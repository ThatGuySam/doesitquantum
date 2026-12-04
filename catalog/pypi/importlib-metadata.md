---
schema_version: 3
description: Read metadata from Python packages.
description_source: https://pypi.org/pypi/importlib-metadata/json
latest_known_version: 10.2.0
latest_known_version_source: https://pypi.org/pypi/importlib-metadata/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: pypi/importlib-metadata
dependencies:
  - target: pypi/furo
    constraint: "*"
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/json
  - target: pypi/ipython
    constraint: "*"
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/json
  - target: pypi/jaraco-packaging
    constraint: ">=9.3"
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/json
  - target: pypi/jaraco-tidelift
    constraint: ">=1.4"
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/json
  - target: pypi/lazy-importer
    constraint: ">=0.1"
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/json
  - target: pypi/pytest-checkdocs
    constraint: ">=2.14"
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/json
  - target: pypi/pytest-cov
    constraint: "*"
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/json
  - target: pypi/pytest-enabler
    constraint: ">=3.4"
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/json
  - target: pypi/pytest-mypy
    constraint: ">=1.0.1"
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/json
  - target: pypi/pytest-ruff
    constraint: ">=0.2.1"
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/json
  - target: pypi/rst-linker
    constraint: ">=1.9"
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/json
  - target: pypi/sphinx
    constraint: ">=3.5"
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/json
  - target: pypi/sphinx-lint
    constraint: "*"
    usage: possible
    source: https://pypi.org/pypi/importlib-metadata/json
  - target: pypi/zipp
    constraint: ">=3.20"
    usage: runtime
    source: https://pypi.org/pypi/importlib-metadata/json
id: "importlib-metadata"
name: "importlib-metadata"
kind: "package"
ecosystem: "pypi"
vendor: "python"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/importlib-metadata/json"
      title: "PyPI publisher metadata for importlib-metadata"
      published: null
      accessed: "2026-12-03"
      quote: "Read metadata from Python packages"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/importlib-metadata/json"
      title: "PyPI publisher metadata for importlib-metadata"
      published: null
      accessed: "2026-12-03"
      quote: "Read metadata from Python packages"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
