---
schema_version: 3
description: High-level concurrency and networking framework on top of asyncio or Trio.
description_source: https://pypi.org/pypi/anyio/json
latest_known_version: 4.16.0
latest_known_version_source: https://pypi.org/pypi/anyio/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: pypi/anyio
dependencies:
  - target: pypi/exceptiongroup
    constraint: ">=1.0.2"
    usage: possible
    source: https://pypi.org/pypi/anyio/json
  - target: pypi/idna
    constraint: ">=2.8"
    usage: runtime
    source: https://pypi.org/pypi/anyio/json
  - target: pypi/trio
    constraint: ">=0.32.0"
    usage: possible
    source: https://pypi.org/pypi/anyio/json
  - target: pypi/typing-extensions
    constraint: ">=4.16.0"
    usage: possible
    source: https://pypi.org/pypi/anyio/json
id: "anyio"
name: "anyio"
kind: "package"
ecosystem: "pypi"
vendor: "agronholm"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/anyio/json"
      title: "PyPI publisher metadata for anyio"
      published: null
      accessed: "2026-12-03"
      quote: "High-level concurrency and networking framework on top of asyncio or Trio"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/anyio/json"
      title: "PyPI publisher metadata for anyio"
      published: null
      accessed: "2026-12-03"
      quote: "High-level concurrency and networking framework on top of asyncio or Trio"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
