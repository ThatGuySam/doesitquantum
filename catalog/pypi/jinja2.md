---
schema_version: 3
description: A very fast and expressive template engine.
description_source: https://pypi.org/pypi/jinja2/json
latest_known_version: 3.1.6
latest_known_version_source: https://pypi.org/pypi/jinja2/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package renders templates against caller-supplied data.
aliases: []
registry: pypi/jinja2
dependencies:
  - target: pypi/babel
    constraint: '>=2.7; extra == "i18n"'
    usage: possible
    source: https://pypi.org/pypi/jinja2/3.1.6/json
    basis: declared
  - target: pypi/markupsafe
    constraint: ">=2.0"
    usage: runtime
    source: https://pypi.org/pypi/jinja2/3.1.6/json
    basis: declared
id: "jinja2"
name: "jinja2"
kind: "package"
ecosystem: "pypi"
vendor: "pallets"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/jinja2/json
      title: PyPI publisher metadata for jinja2
      published: null
      accessed: 2026-12-03
      quote: A very fast and expressive template engine.
    - url: https://pypi.org/pypi/jinja2/3.1.6/json
      title: Python package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A very fast and expressive template engine.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/jinja2/json
      title: PyPI publisher metadata for jinja2
      published: null
      accessed: 2026-12-03
      quote: A very fast and expressive template engine.
    - url: https://pypi.org/pypi/jinja2/3.1.6/json
      title: Python package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A very fast and expressive template engine.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
