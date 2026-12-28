---
schema_version: 3
description: "The Microsoft Authentication Library for Python helps applications obtain tokens for Microsoft cloud services."
description_source: https://pypi.org/pypi/msal/json
latest_known_version: 1.40.0
latest_known_version_source: https://pypi.org/pypi/msal/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares requests, a networking dependency that can perform requests when used.
aliases: []
registry: pypi/msal
id: msal
name: msal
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
  - target: pypi/cryptography
    constraint: <54,>=2.5
    usage: runtime
    source: https://pypi.org/pypi/msal/1.40.0/json
    basis: declared
  - target: pypi/pyjwt
    constraint: "[crypto]<3,>=1.7.1"
    usage: runtime
    source: https://pypi.org/pypi/msal/1.40.0/json
    basis: declared
  - target: pypi/pymsalruntime
    constraint: <0.21,>=0.20; (python_version >= "3.9" and platform_system == "Darwin") and extra == "broker"
    usage: possible
    source: https://pypi.org/pypi/msal/1.40.0/json
    basis: declared
  - target: pypi/pymsalruntime
    constraint: <0.21,>=0.20; (python_version >= "3.9" and platform_system == "Linux") and extra == "broker"
    usage: possible
    source: https://pypi.org/pypi/msal/1.40.0/json
    basis: declared
  - target: pypi/pymsalruntime
    constraint: <0.21,>=0.20; (python_version >= "3.9" and platform_system == "Windows") and extra == "broker"
    usage: possible
    source: https://pypi.org/pypi/msal/1.40.0/json
    basis: declared
  - target: pypi/requests
    constraint: <3,>=2.0.0
    usage: runtime
    source: https://pypi.org/pypi/msal/1.40.0/json
    basis: declared
---

The manifest declares requests, a networking dependency that can perform requests when used.
