---
schema_version: 3
description: Yet another URL library.
description_source: https://pypi.org/pypi/yarl/json
latest_known_version: 1.25.1
latest_known_version_source: https://pypi.org/pypi/yarl/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: pypi/yarl
dependencies:
  - target: pypi/idna
    constraint: ">=2.0"
    usage: runtime
    source: https://pypi.org/pypi/yarl/1.25.1/json
    basis: declared
  - target: pypi/multidict
    constraint: ">=4.0"
    usage: runtime
    source: https://pypi.org/pypi/yarl/1.25.1/json
    basis: declared
  - target: pypi/propcache
    constraint: ">=0.2.1"
    usage: runtime
    source: https://pypi.org/pypi/yarl/1.25.1/json
    basis: declared
id: "yarl"
name: "yarl"
kind: "package"
ecosystem: "pypi"
vendor: "aio-libs"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/yarl/json"
      title: "PyPI publisher metadata for yarl"
      published: null
      accessed: "2026-12-03"
      quote: "Yet another URL library"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/yarl/json"
      title: "PyPI publisher metadata for yarl"
      published: null
      accessed: "2026-12-03"
      quote: "Yet another URL library"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
