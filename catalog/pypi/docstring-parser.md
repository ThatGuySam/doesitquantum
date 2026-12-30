---
schema_version: 3
description: Parse Python docstrings in reST, Google and Numpydoc format.
description_source: https://pypi.org/pypi/docstring-parser/json
latest_known_version: 0.18.0
latest_known_version_source: https://pypi.org/pypi/docstring-parser/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Parses Python docstrings; pure computation.
aliases: []
registry: pypi/docstring-parser
id: docstring-parser
name: docstring-parser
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
summary: Parses Python docstrings; pure computation.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/rr-/docstring_parser
dependencies:
  - target: pypi/pre-commit
    constraint: '>=2.16.0; python_version >= "3.9" and extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/docstring-parser/0.18.0/json
    basis: declared
    phase: build
  - target: pypi/pydoctor
    constraint: '>=25.4.0; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/docstring-parser/0.18.0/json
    basis: declared
    phase: build
  - target: pypi/pydoctor
    constraint: '>=25.4.0; extra == "docs"'
    usage: possible
    source: https://pypi.org/pypi/docstring-parser/0.18.0/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/docstring-parser/0.18.0/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/docstring-parser/0.18.0/json
    basis: declared
    phase: build
---

Parses Python docstrings; pure computation.
