---
schema_version: 3
description: "The Microsoft Authentication Library for Python helps applications obtain tokens for Microsoft cloud services."
description_source: https://pypi.org/pypi/msal/json
latest_known_version: 1.40.0
latest_known_version_source: https://pypi.org/pypi/msal/json
latest_known_version_checked: 2026-12-31
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: MSAL uses a Requests session for HTTP by default.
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
  note: "MSAL creates a Requests session by default. Applications can supply an HTTP client."
  sources:
    - url: https://raw.githubusercontent.com/AzureAD/microsoft-authentication-library-for-python/v1.40.0/msal/application.py
      title: MSAL Python 1.40.0 HTTP client documentation
      published: null
      accessed: 2026-12-31
      quote: "Defaults to a requests session instance."
    - url: https://raw.githubusercontent.com/AzureAD/microsoft-authentication-library-for-python/v1.40.0/msal/application.py
      title: MSAL Python 1.40.0 default HTTP client
      published: null
      accessed: 2026-12-31
      quote: "self.http_client = requests.Session()"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: "For an EC private key, MSAL supports P-256, P-384 and P-521 with ES256, ES384 and ES512 respectively. Other credential types need separate assessment."
  sources:
    - url: https://raw.githubusercontent.com/AzureAD/microsoft-authentication-library-for-python/v1.40.0/msal/application.py
      title: MSAL Python 1.40.0 client credentials
      published: null
      accessed: 2026-12-31
      quote: "Only named P-256, P-384, and P-521 curves are supported\n                (ES256, ES384, and ES512 respectively). Other curves are rejected."
summary: MSAL uses a Requests session by default. Its EC certificate credentials support ES256, ES384 and ES512.
last_verified: 2026-12-31
confidence: primary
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

MSAL uses a Requests session by default. Its EC certificate credentials support ES256, ES384 and ES512.
