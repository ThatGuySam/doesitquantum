---
schema_version: 3
description: Lightweight in-process concurrent programming.
description_source: https://pypi.org/pypi/greenlet/json
latest_known_version: 3.5.6
latest_known_version_source: https://pypi.org/pypi/greenlet/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented operation does not open network connections or use public keys.
aliases: []
registry: pypi/greenlet
dependencies:
  - target: pypi/furo
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/greenlet/3.5.6/json
    basis: declared
    phase: build
  - target: pypi/objgraph
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/greenlet/3.5.6/json
    basis: declared
    phase: build
  - target: pypi/psutil
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/greenlet/3.5.6/json
    basis: declared
    phase: build
  - target: pypi/setuptools
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/greenlet/3.5.6/json
    basis: declared
    phase: build
  - target: pypi/sphinx
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/greenlet/3.5.6/json
    basis: declared
    phase: build
id: "greenlet"
name: "greenlet"
kind: "package"
ecosystem: "pypi"
vendor: "python-greenlet"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/greenlet/json"
      title: "PyPI publisher metadata for greenlet"
      published: null
      accessed: "2026-12-03"
      quote: "Lightweight in-process concurrent programming"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/greenlet/json"
      title: "PyPI publisher metadata for greenlet"
      published: null
      accessed: "2026-12-03"
      quote: "Lightweight in-process concurrent programming"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
