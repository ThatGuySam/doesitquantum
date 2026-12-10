---
schema_version: 3
description: Modern, extensible Python build backend.
description_source: https://pypi.org/pypi/hatchling/json
latest_known_version: 1.33.0
latest_known_version_source: https://pypi.org/pypi/hatchling/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: pypi/hatchling
dependencies:
  - target: pypi/packaging
    constraint: ">=24.2"
    usage: runtime
    source: https://pypi.org/pypi/hatchling/1.33.0/json
    basis: declared
  - target: pypi/pathspec
    constraint: ">=0.10.1"
    usage: runtime
    source: https://pypi.org/pypi/hatchling/1.33.0/json
    basis: declared
  - target: pypi/pluggy
    constraint: ">=1.0.0"
    usage: runtime
    source: https://pypi.org/pypi/hatchling/1.33.0/json
    basis: declared
  - target: pypi/tomli
    constraint: '>=1.2.2; python_version < "3.11"'
    usage: runtime
    source: https://pypi.org/pypi/hatchling/1.33.0/json
    basis: declared
  - target: pypi/tomlkit
    constraint: ">=0.11.1"
    usage: runtime
    source: https://pypi.org/pypi/hatchling/1.33.0/json
    basis: declared
  - target: pypi/trove-classifiers
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/hatchling/1.33.0/json
    basis: declared
id: "hatchling"
name: "hatchling"
kind: "package"
ecosystem: "pypi"
vendor: "pypa"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/hatchling/json"
      title: "PyPI publisher metadata for hatchling"
      published: null
      accessed: "2026-12-03"
      quote: "Modern, extensible Python build backend"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/hatchling/json"
      title: "PyPI publisher metadata for hatchling"
      published: null
      accessed: "2026-12-03"
      quote: "Modern, extensible Python build backend"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
