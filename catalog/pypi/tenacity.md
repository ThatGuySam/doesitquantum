---
schema_version: 3
description: Retry code until it succeeds.
description_source: https://pypi.org/pypi/tenacity/json
latest_known_version: 9.2.1
latest_known_version_source: https://pypi.org/pypi/tenacity/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: pypi/tenacity
dependencies:
  - target: pypi/pytest
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/tenacity/9.2.1/json
    basis: declared
  - target: pypi/reno
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/tenacity/9.2.1/json
    basis: declared
  - target: pypi/sphinx
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/tenacity/9.2.1/json
    basis: declared
  - target: pypi/tornado
    constraint: '>=6.0; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/tenacity/9.2.1/json
    basis: declared
id: "tenacity"
name: "tenacity"
kind: "package"
ecosystem: "pypi"
vendor: "jd"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/tenacity/json"
      title: "PyPI publisher metadata for tenacity"
      published: null
      accessed: "2026-12-03"
      quote: "Retry code until it succeeds"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/tenacity/json"
      title: "PyPI publisher metadata for tenacity"
      published: null
      accessed: "2026-12-03"
      quote: "Retry code until it succeeds"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
