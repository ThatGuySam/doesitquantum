---
schema_version: 3
description: A generic, spec-compliant, thorough implementation of the OAuth request-signing logic.
description_source: https://pypi.org/pypi/oauthlib/json
latest_known_version: 4.0.1
latest_known_version_source: https://pypi.org/pypi/oauthlib/json
latest_known_version_checked: 2026-12-09
status_changed: '2026-12-29'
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
  status: not-applicable
  algorithm: null
  since_version: null
  note: OAuthLib returns request components to the caller. The HTTP client handles any TLS key exchange.
  sources:
    - id: oauth-request-1
      url: https://raw.githubusercontent.com/oauthlib/oauthlib/v4.0.1/README.rst
      title: OAuthLib 4.0.1 HTTP integration
      published: null
      accessed: '2026-12-29'
      quote: "Use it to graft OAuth\nclient support onto your favorite HTTP library"
    - id: oauth-request-2
      url: https://raw.githubusercontent.com/oauthlib/oauthlib/v4.0.1/oauthlib/oauth1/rfc5849/__init__.py
      title: OAuthLib 4.0.1 OAuth 1 Client.sign return value
      published: null
      accessed: '2026-12-29'
      quote: Returns a 3-tuple of the signed request's URI, headers, and body.
    - id: oauth-request-3
      url: https://raw.githubusercontent.com/oauthlib/oauthlib/v4.0.1/oauthlib/oauth2/rfc6749/clients/base.py
      title: OAuthLib 4.0.1 OAuth 2 token request components
      published: null
      accessed: '2026-12-29'
      quote: return token_url, FORM_ENC_HEADERS, body
signatures:
  status: not-pq
  since_version: null
  algorithm: RSA
  note: OAuthLib 4.0.1 uses RSA PKCS#1 v1.5 when the application chooses an OAuth 1 RSA signature method and supplies the signing key.
  sources:
    - id: oauth1-rsa
      url: https://raw.githubusercontent.com/oauthlib/oauthlib/v4.0.1/oauthlib/oauth1/rfc5849/signature.py
      title: OAuthLib 4.0.1 RSA request signing
      published: null
      accessed: '2026-12-29'
      quote: 'Perform signing: S = RSASSA-PKCS1-V1_5-SIGN (K, M)'
    - id: oauth1-method
      url: https://raw.githubusercontent.com/oauthlib/oauthlib/v4.0.1/oauthlib/oauth1/rfc5849/__init__.py
      title: OAuthLib 4.0.1 RSA signature method
      published: null
      accessed: '2026-12-29'
      quote: SIGNATURE_RSA_SHA256 = "RSA-SHA256"
summary: OAuthLib returns request components to the HTTP client, which handles TLS. Its OAuth 1 RSA signing option uses PKCS#1 v1.5.
last_verified: '2026-12-29'
confidence: primary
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
headline_scope: oauth1-rsa
scopes:
  - id: oauth1-rsa
    label: OAuth 1 request signing with RSA
    operation: token-signing
    plane: data
    roles:
      - local
    role_coverage: complete
    applies_when: The application selects an RSA signature method on the OAuth 1 client in OAuthLib 4.0.1.
    role_source_refs:
      - oauth-request-2
      - oauth1-rsa
      - oauth1-method
    claims:
      - role: local
        capability: key_exchange
        from_capability: key_exchange
        source_refs:
          - oauth-request-1
          - oauth-request-2
      - role: local
        capability: signatures
        from_capability: signatures
        source_refs:
          - oauth1-rsa
          - oauth1-method
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: oauth2-preparation
    label: OAuth 2 token request preparation
    operation: token-preparation
    plane: data
    roles:
      - local
    role_coverage: complete
    applies_when: The caller prepares a token request for its own HTTP client.
    role_source_refs:
      - oauth-request-3
    claims:
      - role: local
        capability: key_exchange
        from_capability: key_exchange
        source_refs:
          - oauth-request-1
          - oauth-request-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

OAuthLib returns request components to the HTTP client, which handles TLS. Its OAuth 1 RSA signing option uses PKCS#1 v1.5.
