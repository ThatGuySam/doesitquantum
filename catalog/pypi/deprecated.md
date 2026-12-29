---
schema_version: 3
description: Deprecated marks Python functions, classes and methods as deprecated.
description_source: https://pypi.org/pypi/deprecated/3.0.1/json
latest_known_version: 3.0.1
latest_known_version_source: https://pypi.org/pypi/deprecated/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The decorator emits warnings when callers use a deprecated Python API.
aliases: []
registry: pypi/deprecated
id: deprecated
name: Deprecated
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Producing a deprecation warning requires no key exchange.
  sources:
    - url: https://pypi.org/pypi/deprecated/3.0.1/json
      title: deprecated 3.0.1 release description
      published: 2026-10-30
      accessed: 2026-12-28
      quote: Python `@deprecated` decorator to deprecate old python classes, functions or methods.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The warning mechanism performs no public-key authentication.
  sources:
    - url: https://pypi.org/pypi/deprecated/3.0.1/json
      title: deprecated 3.0.1 release description
      published: 2026-10-30
      accessed: 2026-12-28
      quote: Python `@deprecated` decorator to deprecate old python classes, functions or methods.
summary: Deprecated wraps Python objects to warn callers. Any network operation belongs to the wrapped API.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: pypi/wrapt
    constraint: <3,>=1.16
    usage: runtime
    source: https://pypi.org/pypi/deprecated/3.0.1/json
    basis: declared
upstream_url: https://github.com/laurent-laporte-pro/deprecated
---

Deprecated wraps Python objects to warn callers. Any network operation belongs to the wrapped API.
