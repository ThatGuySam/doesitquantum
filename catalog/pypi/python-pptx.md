---
schema_version: 3
description: python-pptx creates, reads and updates PowerPoint presentations in PPTX format.
description_source: https://pypi.org/pypi/python-pptx/1.0.2/json
latest_known_version: 1.0.2
latest_known_version_source: https://pypi.org/pypi/python-pptx/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package works on presentation files and their XML contents in memory.
aliases: []
registry: pypi/python-pptx
id: python-pptx
name: python-pptx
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
    - url: https://raw.githubusercontent.com/scanny/python-pptx/v1.0.2/README.rst
      title: python-pptx 1.0.2 README.rst
      published: null
      accessed: 2026-12-29
      quote: |-
        *python-pptx* is a Python library for creating, reading, and updating PowerPoint (.pptx)
        files.
    - url: https://raw.githubusercontent.com/scanny/python-pptx/v1.0.2/src/pptx/oxml/__init__.py
      title: python-pptx 1.0.2 __init__.py
      published: null
      accessed: 2026-12-29
      quote: Return root lxml element obtained by parsing XML character string in `xml`.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/scanny/python-pptx/v1.0.2/README.rst
      title: python-pptx 1.0.2 README.rst
      published: null
      accessed: 2026-12-29
      quote: |-
        *python-pptx* is a Python library for creating, reading, and updating PowerPoint (.pptx)
        files.
    - url: https://raw.githubusercontent.com/scanny/python-pptx/v1.0.2/src/pptx/oxml/__init__.py
      title: python-pptx 1.0.2 __init__.py
      published: null
      accessed: 2026-12-29
      quote: Return root lxml element obtained by parsing XML character string in `xml`.
summary: Editing presentation files involves neither key exchange nor digital signing.
last_verified: 2026-12-29
confidence: primary
upstream_url: https://github.com/scanny/python-pptx
dependencies:
  - target: pypi/lxml
    constraint: ">=3.1.0"
    usage: runtime
    source: https://pypi.org/pypi/python-pptx/1.0.2/json
    basis: declared
    relationship: context
    scope: The parser reads XML content from document parts supplied in memory.
  - target: pypi/pillow
    constraint: ">=3.3.2"
    usage: runtime
    source: https://pypi.org/pypi/python-pptx/1.0.2/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: ">=4.9.0"
    usage: runtime
    source: https://pypi.org/pypi/python-pptx/1.0.2/json
    basis: declared
  - target: pypi/xlsxwriter
    constraint: ">=0.5.7"
    usage: runtime
    source: https://pypi.org/pypi/python-pptx/1.0.2/json
    basis: declared
---

Editing presentation files involves neither key exchange nor digital signing.

The [XML parser](https://raw.githubusercontent.com/scanny/python-pptx/v1.0.2/src/pptx/oxml/__init__.py) consumes presentation data. An application serving a presentation over HTTP supplies its own transport.
