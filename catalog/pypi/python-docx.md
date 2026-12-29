---
schema_version: 3
description: python-docx reads, creates and updates Microsoft Word documents in DOCX format.
description_source: https://pypi.org/pypi/python-docx/1.2.0/json
latest_known_version: 1.2.0
latest_known_version_source: https://pypi.org/pypi/python-docx/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package reads and writes document files and parses their XML content locally.
aliases: []
registry: pypi/python-docx
id: python-docx
name: python-docx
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
    - url: https://raw.githubusercontent.com/python-openxml/python-docx/v1.2.0/README.md
      title: python-docx 1.2.0 README.md
      published: null
      accessed: 2026-12-29
      quote: "*python-docx* is a Python library for reading, creating, and updating Microsoft Word 2007+ (.docx) files."
    - url: https://raw.githubusercontent.com/python-openxml/python-docx/v1.2.0/src/docx/oxml/parser.py
      title: python-docx 1.2.0 parser.py
      published: null
      accessed: 2026-12-29
      quote: Root lxml element obtained by parsing XML character string `xml`.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/python-openxml/python-docx/v1.2.0/README.md
      title: python-docx 1.2.0 README.md
      published: null
      accessed: 2026-12-29
      quote: "*python-docx* is a Python library for reading, creating, and updating Microsoft Word 2007+ (.docx) files."
    - url: https://raw.githubusercontent.com/python-openxml/python-docx/v1.2.0/src/docx/oxml/parser.py
      title: python-docx 1.2.0 parser.py
      published: null
      accessed: 2026-12-29
      quote: Root lxml element obtained by parsing XML character string `xml`.
summary: Editing DOCX files involves neither key exchange nor digital signing.
last_verified: 2026-12-29
confidence: primary
upstream_url: https://github.com/python-openxml/python-docx
dependencies:
  - target: pypi/lxml
    constraint: ">=3.1.0"
    usage: runtime
    source: https://pypi.org/pypi/python-docx/1.2.0/json
    basis: declared
    relationship: context
    scope: The parser reads XML content from document parts supplied in memory.
  - target: pypi/typing-extensions
    constraint: ">=4.9.0"
    usage: runtime
    source: https://pypi.org/pypi/python-docx/1.2.0/json
    basis: declared
---

Editing DOCX files involves neither key exchange nor digital signing.

The [XML parser](https://raw.githubusercontent.com/python-openxml/python-docx/v1.2.0/src/docx/oxml/parser.py) consumes document data supplied by the caller. Document delivery is outside this assessment.
