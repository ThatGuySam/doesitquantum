---
schema_version: 3
description: A generic, spec-compliant, thorough implementation of the OAuth request-signing logic.
description_source: https://pypi.org/pypi/oauthlib/json
latest_known_version: 4.0.1
latest_known_version_source: https://pypi.org/pypi/oauthlib/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The library implements OAuth protocol logic and request signing for caller-supplied HTTP transport.
aliases: []
registry: pypi/oauthlib
id: oauthlib
name: oauthlib
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: not-pq
  since_version: null
  algorithm: RSA
  note: OAuthlib implements OAuth 1 RSA request signing via PKCS#1 v1.5. The application chooses the OAuth signature method and credentials.
  sources:
    - url: https://raw.githubusercontent.com/oauthlib/oauthlib/master/oauthlib/oauth1/rfc5849/signature.py
      title: OAuthlib RSA OAuth 1 signing implementation
      published: null
      accessed: 2026-12-10
      quote: RSASSA-PKCS1-v1_5
summary: The library implements OAuth protocol logic and request signing for caller-supplied HTTP transport.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/oauthlib/oauthlib
dependencies:
  - target: pypi/blinker
    constraint: '>=1.4.0; extra == "signals"'
    usage: possible
    source: https://pypi.org/pypi/oauthlib/4.0.1/json
    basis: declared
  - target: pypi/cryptography
    constraint: '>=3.0.0; extra == "rsa"'
    usage: possible
    source: https://pypi.org/pypi/oauthlib/4.0.1/json
    basis: declared
  - target: pypi/cryptography
    constraint: '>=3.0.0; extra == "signedtoken"'
    usage: possible
    source: https://pypi.org/pypi/oauthlib/4.0.1/json
    basis: declared
  - target: pypi/pyjwt
    constraint: <3,>=2.0.0; extra == "signedtoken"
    usage: possible
    source: https://pypi.org/pypi/oauthlib/4.0.1/json
    basis: declared
---

The library implements OAuth protocol logic and request signing for caller-supplied HTTP transport.
