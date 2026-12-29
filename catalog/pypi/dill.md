---
schema_version: 3
description: dill serializes Python objects and interpreter state into byte streams.
description_source: https://pypi.org/pypi/dill/0.4.1/json
latest_known_version: 0.4.1
latest_known_version_source: https://pypi.org/pypi/dill/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The serializer converts objects and bytes locally without opening a network connection.
aliases: []
registry: pypi/dill
id: dill
name: dill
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
  sources:
    - url: https://raw.githubusercontent.com/uqfoundation/dill/0.4.1/README.md
      title: dill 0.4.1 README.md
      published: null
      accessed: 2026-12-29
      quote: |-
        Serialization
        is the process of converting an object to a byte stream, and the inverse
        of which is converting a byte stream back to a Python object hierarchy.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/uqfoundation/dill/0.4.1/README.md
      title: dill 0.4.1 README.md
      published: null
      accessed: 2026-12-29
      quote: |-
        Serialization
        is the process of converting an object to a byte stream, and the inverse
        of which is converting a byte stream back to a Python object hierarchy.
summary: Object serialization performs neither key exchange nor digital signing.
last_verified: 2026-12-29
confidence: primary
upstream_url: https://github.com/uqfoundation/dill
dependencies:
  - target: pypi/gprof2dot
    constraint: '>=2022.7.29; extra == "profile"'
    usage: possible
    source: https://pypi.org/pypi/dill/0.4.1/json
    basis: declared
  - target: pypi/objgraph
    constraint: '>=1.7.2; extra == "graph"'
    usage: possible
    source: https://pypi.org/pypi/dill/0.4.1/json
    basis: declared
---

Object serialization performs neither key exchange nor digital signing.

A caller can send the resulting bytes over a separate transport. This assessment covers the serializer.
