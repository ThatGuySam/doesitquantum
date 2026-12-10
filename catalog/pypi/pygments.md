---
schema_version: 3
description: Pygments is a syntax highlighting package written in Python.
description_source: https://pypi.org/pypi/pygments/json
latest_known_version: 2.21.0
latest_known_version_source: https://pypi.org/pypi/pygments/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package lexes and highlights text supplied by the caller.
aliases: []
registry: pypi/pygments
dependencies:
  - target: pypi/colorama
    constraint: '>=0.4.6; extra == "windows-terminal"'
    usage: possible
    source: https://pypi.org/pypi/pygments/2.21.0/json
    basis: declared
id: "pygments"
name: "pygments"
kind: "package"
ecosystem: "pypi"
vendor: "pygments"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/pygments/json
      title: PyPI publisher metadata for pygments
      published: null
      accessed: 2026-12-03
      quote: Pygments is a syntax highlighting package written in Python.
    - url: https://pypi.org/pypi/pygments/2.21.0/json
      title: Python package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Pygments is a syntax highlighting package written in Python.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/pygments/json
      title: PyPI publisher metadata for pygments
      published: null
      accessed: 2026-12-03
      quote: Pygments is a syntax highlighting package written in Python.
    - url: https://pypi.org/pypi/pygments/2.21.0/json
      title: Python package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Pygments is a syntax highlighting package written in Python.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
