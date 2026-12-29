---
schema_version: 3
description: The ultimate Python library in building OAuth and OpenID Connect servers and clients.
description_source: https://pypi.org/pypi/authlib/json
latest_known_version: 1.10.0
latest_known_version_source: https://pypi.org/pypi/authlib/json
latest_known_version_checked: 2026-12-25
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/authlib
id: "authlib"
name: "authlib"
kind: "package"
ecosystem: "pypi"
vendor: "authlib"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "Authlib’s bundled JWE key management list is classical or symmetric."
  sources:
    - url: "https://raw.githubusercontent.com/authlib/authlib/v1.10.0/authlib/jose/rfc7518/jwe_algs.py"
      title: "raw.githubusercontent.com · jwe_algs.py"
      published: null
      accessed: "2026-12-25"
      quote: "RSAES OAEP using default parameters"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "Authlib’s bundled JWS algorithm list is classical or symmetric."
  sources:
    - url: "https://raw.githubusercontent.com/authlib/authlib/v1.10.0/authlib/jose/rfc7518/jws_algs.py"
      title: "raw.githubusercontent.com · jws_algs.py"
      published: null
      accessed: "2026-12-25"
      quote: "RSAAlgorithm(256),  # RS256"
summary: "Authlib’s bundled JOSE algorithms include RSA-OAEP for JWE key management and RS256 for JWS signatures."
last_verified: "2026-12-25"
confidence: "primary"
headline_scope: file-encryption
scope_sources:
  - id: latest-release
    url: https://pypi.org/pypi/authlib/1.10.0/json
    title: Authlib 1.10.0 on PyPI
    published: null
    accessed: '2026-12-25'
    quote: '"version":"1.10.0"'
  - url: https://raw.githubusercontent.com/authlib/authlib/v1.10.0/authlib/jose/rfc7518/jwe_algs.py
    title: raw.githubusercontent.com · jwe_algs.py
    published: null
    accessed: '2026-12-25'
    quote: RSAES OAEP using default parameters
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/authlib/authlib/v1.10.0/authlib/jose/rfc7518/jws_algs.py
    title: raw.githubusercontent.com · jws_algs.py
    published: null
    accessed: '2026-12-25'
    quote: 'RSAAlgorithm(256),  # RS256'
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/authlib/1.10.0/json
    title: authlib 1.10.0 registry dependency declaration
    quote: joserfc>=1.6.8
    published: null
    accessed: '2026-12-25'
  - id: registry-2
    url: https://pypi.org/pypi/authlib/1.10.0/json
    title: authlib 1.10.0 registry dependency declaration
    quote: joserfc>=1.6.8
    published: null
    accessed: '2026-12-25'
scopes:
  - id: file-encryption
    label: Authlib JOSE signing and encryption
    operation: file-encryption
    plane: at-rest
    applies_when: The application uses Authlib’s JOSE APIs to encrypt or sign data.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
      - registry-2
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: Authlib’s bundled JWE key management list is classical or symmetric.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: Authlib’s bundled JWS algorithm list is classical or symmetric.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: requirement-1
        role: local
        capability: key_exchange
        group: joserfc
        target: pypi/joserfc
        version_constraint: joserfc>=1.6.8
        applies_when: Authlib uses joserfc to process JWE encryption.
        feature: JOSE encryption implementation
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 1.10.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
      - id: requirement-2
        role: local
        capability: signatures
        group: joserfc
        target: pypi/joserfc
        version_constraint: joserfc>=1.6.8
        applies_when: Authlib uses joserfc to process JWS signatures.
        feature: JOSE signature handling
        source_refs:
          - registry-2
        selection: selected
        evaluation:
          status: unresolved
          note: The 1.10.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: pypi/cryptography
    constraint: ">=45.0.1"
    usage: runtime
    source: https://pypi.org/pypi/authlib/1.10.0/json
    basis: declared
  - target: pypi/joserfc
    constraint: ">=1.6.8"
    usage: runtime
    source: https://pypi.org/pypi/authlib/1.10.0/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: '>=4.12; python_version < "3.13"'
    usage: possible
    source: https://pypi.org/pypi/authlib/1.10.0/json
    basis: declared
---

Authlib’s bundled JOSE algorithms include RSA-OAEP for JWE key management and RS256 for JWS signatures.
