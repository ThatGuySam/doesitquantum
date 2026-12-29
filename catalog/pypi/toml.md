---
schema_version: 3
description: The toml package reads and writes TOML configuration data in Python.
description_source: https://raw.githubusercontent.com/uiri/toml/0.10.2/README.rst
latest_known_version: 0.10.2
latest_known_version_source: https://pypi.org/pypi/toml/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package parses and serializes TOML values locally.
aliases: []
registry: pypi/toml
id: toml
name: toml for Python
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Reading TOML text requires no key exchange.
  sources:
    - url: https://raw.githubusercontent.com/uiri/toml/0.10.2/README.rst
      title: toml 0.10.2 README.rst
      published: null
      accessed: 2026-12-29
      quote: A Python library for parsing and creating `TOML <https://en.wikipedia.org/wiki/TOML>`_.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The serializer does not create or verify a digital signature.
  sources:
    - url: https://raw.githubusercontent.com/uiri/toml/0.10.2/README.rst
      title: toml 0.10.2 README.rst
      published: null
      accessed: 2026-12-29
      quote: A Python library for parsing and creating `TOML <https://en.wikipedia.org/wiki/TOML>`_.
summary: Parsing and writing TOML data have no public-key operation. The caller selects the data source.
last_verified: 2026-12-29
confidence: primary
dependencies: []
upstream_url: https://github.com/uiri/toml
---

Parsing and writing TOML data have no public-key operation. The caller selects the data source.
