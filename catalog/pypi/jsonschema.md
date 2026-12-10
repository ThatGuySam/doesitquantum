---
schema_version: 3
description: An implementation of JSON Schema validation for Python.
description_source: https://pypi.org/pypi/jsonschema/json
latest_known_version: 4.26.0
latest_known_version_source: https://pypi.org/pypi/jsonschema/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: pypi/jsonschema
dependencies:
  - target: pypi/attrs
    constraint: ">=22.2.0"
    usage: runtime
    source: https://pypi.org/pypi/jsonschema/4.26.0/json
    basis: declared
  - target: pypi/fqdn
    constraint: ; extra == "format"
    usage: possible
    source: https://pypi.org/pypi/jsonschema/4.26.0/json
    basis: declared
  - target: pypi/fqdn
    constraint: ; extra == "format-nongpl"
    usage: possible
    source: https://pypi.org/pypi/jsonschema/4.26.0/json
    basis: declared
  - target: pypi/idna
    constraint: ; extra == "format"
    usage: possible
    source: https://pypi.org/pypi/jsonschema/4.26.0/json
    basis: declared
  - target: pypi/idna
    constraint: ; extra == "format-nongpl"
    usage: possible
    source: https://pypi.org/pypi/jsonschema/4.26.0/json
    basis: declared
  - target: pypi/isoduration
    constraint: ; extra == "format"
    usage: possible
    source: https://pypi.org/pypi/jsonschema/4.26.0/json
    basis: declared
  - target: pypi/isoduration
    constraint: ; extra == "format-nongpl"
    usage: possible
    source: https://pypi.org/pypi/jsonschema/4.26.0/json
    basis: declared
  - target: pypi/jsonpointer
    constraint: '>1.13; extra == "format"'
    usage: possible
    source: https://pypi.org/pypi/jsonschema/4.26.0/json
    basis: declared
  - target: pypi/jsonpointer
    constraint: '>1.13; extra == "format-nongpl"'
    usage: possible
    source: https://pypi.org/pypi/jsonschema/4.26.0/json
    basis: declared
  - target: pypi/jsonschema-specifications
    constraint: ">=2023.03.6"
    usage: runtime
    source: https://pypi.org/pypi/jsonschema/4.26.0/json
    basis: declared
  - target: pypi/referencing
    constraint: ">=0.28.4"
    usage: runtime
    source: https://pypi.org/pypi/jsonschema/4.26.0/json
    basis: declared
  - target: pypi/rfc3339-validator
    constraint: ; extra == "format"
    usage: possible
    source: https://pypi.org/pypi/jsonschema/4.26.0/json
    basis: declared
  - target: pypi/rfc3339-validator
    constraint: ; extra == "format-nongpl"
    usage: possible
    source: https://pypi.org/pypi/jsonschema/4.26.0/json
    basis: declared
  - target: pypi/rfc3986-validator
    constraint: '>0.1.0; extra == "format-nongpl"'
    usage: possible
    source: https://pypi.org/pypi/jsonschema/4.26.0/json
    basis: declared
  - target: pypi/rfc3987
    constraint: ; extra == "format"
    usage: possible
    source: https://pypi.org/pypi/jsonschema/4.26.0/json
    basis: declared
  - target: pypi/rfc3987-syntax
    constraint: '>=1.1.0; extra == "format-nongpl"'
    usage: possible
    source: https://pypi.org/pypi/jsonschema/4.26.0/json
    basis: declared
  - target: pypi/rpds-py
    constraint: ">=0.25.0"
    usage: runtime
    source: https://pypi.org/pypi/jsonschema/4.26.0/json
    basis: declared
  - target: pypi/uri-template
    constraint: ; extra == "format"
    usage: possible
    source: https://pypi.org/pypi/jsonschema/4.26.0/json
    basis: declared
  - target: pypi/uri-template
    constraint: ; extra == "format-nongpl"
    usage: possible
    source: https://pypi.org/pypi/jsonschema/4.26.0/json
    basis: declared
  - target: pypi/webcolors
    constraint: '>=1.11; extra == "format"'
    usage: possible
    source: https://pypi.org/pypi/jsonschema/4.26.0/json
    basis: declared
  - target: pypi/webcolors
    constraint: '>=24.6.0; extra == "format-nongpl"'
    usage: possible
    source: https://pypi.org/pypi/jsonschema/4.26.0/json
    basis: declared
  - target: runtime/python
    basis: inferred
    phase: runtime
    usage: possible
    constraint: jsonschema 4.26.0 deprecated automatic remote reference retrieval over HTTPS with CPython urllib
    source: https://raw.githubusercontent.com/python-jsonschema/jsonschema/v4.26.0/jsonschema/validators.py
id: "jsonschema"
name: "jsonschema"
kind: "package"
ecosystem: "pypi"
vendor: "python-jsonschema"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/jsonschema/json"
      title: "PyPI publisher metadata for jsonschema"
      published: null
      accessed: "2026-12-03"
      quote: "An implementation of JSON Schema validation for Python"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/jsonschema/json"
      title: "PyPI publisher metadata for jsonschema"
      published: null
      accessed: "2026-12-03"
      quote: "An implementation of JSON Schema validation for Python"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
