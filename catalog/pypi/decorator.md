---
schema_version: 3
description: The decorator module builds Python decorators that preserve function signatures.
description_source: https://raw.githubusercontent.com/micheles/decorator/5.3.2/README.rst
latest_known_version: 5.3.2
latest_known_version_source: https://pypi.org/pypi/decorator/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Function wrappers preserve the parameters of Python callables.
aliases: []
registry: pypi/decorator
id: decorator
name: decorator
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Creating a function wrapper does not establish a connection.
  sources:
    - url: https://raw.githubusercontent.com/micheles/decorator/5.3.2/README.rst
      title: decorator 5.3.2 README.rst
      published: null
      accessed: 2026-12-29
      quote: |-
        The goal of the decorator module is to make it easy to define
        signature-preserving function decorators and decorator factories.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: A Python function signature describes call parameters and has no signing key.
  sources:
    - url: https://raw.githubusercontent.com/micheles/decorator/5.3.2/README.rst
      title: decorator 5.3.2 README.rst
      published: null
      accessed: 2026-12-29
      quote: |-
        The goal of the decorator module is to make it easy to define
        signature-preserving function decorators and decorator factories.
summary: The signatures preserved by decorator are Python call signatures. The wrapped function controls any network access.
last_verified: 2026-12-29
confidence: primary
dependencies: []
upstream_url: https://github.com/micheles/decorator
---

The signatures preserved by decorator are Python call signatures. The wrapped function controls any network access.
