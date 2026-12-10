---
schema_version: 3
description: Render rich text, tables, progress bars, syntax highlighting, markdown and more to the terminal.
description_source: https://pypi.org/pypi/rich/json
latest_known_version: 15.0.0
latest_known_version_source: https://pypi.org/pypi/rich/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package formats text and structured values for terminal output.
aliases: []
registry: pypi/rich
dependencies:
  - target: pypi/ipywidgets
    constraint: <9,>=7.5.1; extra == "jupyter"
    usage: possible
    source: https://pypi.org/pypi/rich/15.0.0/json
    basis: declared
  - target: pypi/markdown-it-py
    constraint: ">=2.2.0"
    usage: runtime
    source: https://pypi.org/pypi/rich/15.0.0/json
    basis: declared
  - target: pypi/pygments
    constraint: <3.0.0,>=2.13.0
    usage: runtime
    source: https://pypi.org/pypi/rich/15.0.0/json
    basis: declared
id: "rich"
name: "rich"
kind: "package"
ecosystem: "pypi"
vendor: "Will McGugan"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/rich/json
      title: PyPI publisher metadata for rich
      published: null
      accessed: 2026-12-03
      quote: Render rich text, tables, progress bars, syntax highlighting, markdown and more to the terminal
    - url: https://pypi.org/pypi/rich/15.0.0/json
      title: Python package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Render rich text, tables, progress bars, syntax highlighting, markdown and more to the terminal
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/rich/json
      title: PyPI publisher metadata for rich
      published: null
      accessed: 2026-12-03
      quote: Render rich text, tables, progress bars, syntax highlighting, markdown and more to the terminal
    - url: https://pypi.org/pypi/rich/15.0.0/json
      title: Python package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Render rich text, tables, progress bars, syntax highlighting, markdown and more to the terminal
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-10"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
