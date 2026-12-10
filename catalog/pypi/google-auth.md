---
schema_version: 3
description: Google Authentication Library.
description_source: https://pypi.org/pypi/google-auth/json
latest_known_version: 2.63.4
latest_known_version_source: https://pypi.org/pypi/google-auth/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/google-auth
id: "google-auth"
name: "google-auth"
kind: "package"
ecosystem: "pypi"
vendor: "googleapis"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from the configured Python HTTPS transport."
  sources:
    - url: "https://pypi.org/pypi/google-auth/json"
      title: "PyPI publisher metadata for google-auth"
      published: null
      accessed: "2026-12-03"
      quote: "Google Authentication Library"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The service-account JWT signer uses RSA or classical elliptic curves."
  sources:
    - url: "https://raw.githubusercontent.com/googleapis/google-auth-library-python/main/google/auth/crypt/rsa.py"
      title: "raw.githubusercontent.com · rsa.py"
      published: null
      accessed: "2026-12-03"
      quote: "RSA cryptography signer and verifier."
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: token-signing
scope_sources:
  - url: https://pypi.org/pypi/google-auth/json
    title: PyPI publisher metadata for google-auth
    published: null
    accessed: '2026-12-03'
    quote: Google Authentication Library
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/googleapis/google-auth-library-python/main/google/auth/crypt/rsa.py
    title: raw.githubusercontent.com · rsa.py
    published: null
    accessed: '2026-12-03'
    quote: RSA cryptography signer and verifier.
    id: signatures-1
scopes:
  - id: token-signing
    label: Local OAuth credential signing
    operation: token-signing
    plane: data
    applies_when: Review the package’s key exchange and signature paths where it is used.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: The service-account JWT signer uses RSA or classical elliptic curves.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Review the package’s key exchange and signature paths where it is used.
