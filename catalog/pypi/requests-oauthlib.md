---
schema_version: 3
description: OAuthlib authentication support for Requests.
description_source: https://pypi.org/pypi/requests-oauthlib/json
latest_known_version: 2.0.0
latest_known_version_source: https://pypi.org/pypi/requests-oauthlib/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares requests, a networking dependency that can perform requests when used.
aliases: []
registry: pypi/requests-oauthlib
id: requests-oauthlib
name: requests-oauthlib
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The manifest declares requests, a networking dependency that can perform requests when used.
last_verified: 2026-12-09
confidence: unverified
dependencies:
  - target: pypi/oauthlib
    constraint: ">=3.0.0"
    usage: runtime
    source: https://pypi.org/pypi/requests-oauthlib/2.0.0/json
    basis: declared
  - target: pypi/oauthlib
    constraint: '[signedtoken]>=3.0.0; extra == "rsa"'
    usage: possible
    source: https://pypi.org/pypi/requests-oauthlib/2.0.0/json
    basis: declared
  - target: pypi/requests
    constraint: ">=2.0.0"
    usage: runtime
    source: https://pypi.org/pypi/requests-oauthlib/2.0.0/json
    basis: declared
---

The manifest declares requests, a networking dependency that can perform requests when used.
