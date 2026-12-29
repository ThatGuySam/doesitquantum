---
schema_version: 3
description: backoff adds retry policies and wait intervals to Python functions.
description_source: https://raw.githubusercontent.com/litl/backoff/v2.2.1/README.rst
latest_known_version: 2.2.1
latest_known_version_source: https://pypi.org/pypi/backoff/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The decorators schedule calls to a function supplied by the application.
aliases: []
registry: pypi/backoff
id: backoff
name: backoff
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: A retried function chooses its own connection and key exchange.
  sources:
    - url: https://raw.githubusercontent.com/litl/backoff/v2.2.1/README.rst
      title: backoff 2.2.1 README.rst
      published: null
      accessed: 2026-12-29
      quote: |-
        This module provides function decorators which can be used to wrap a
        function such that it will be retried until some condition is met.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The retry policy performs no signing or signature verification.
  sources:
    - url: https://raw.githubusercontent.com/litl/backoff/v2.2.1/README.rst
      title: backoff 2.2.1 README.rst
      published: null
      accessed: 2026-12-29
      quote: |-
        This module provides function decorators which can be used to wrap a
        function such that it will be retried until some condition is met.
summary: The decorator controls retry timing. The wrapped function determines whether a request is sent.
last_verified: 2026-12-29
confidence: primary
dependencies: []
upstream_url: https://github.com/litl/backoff
---

The decorator controls retry timing. The wrapped function determines whether a request is sent.
