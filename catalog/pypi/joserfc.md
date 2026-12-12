---
schema_version: 3
description: The ultimate Python library for JOSE RFCs, including JWS, JWE, JWK, JWA, JWT.
description_source: https://pypi.org/pypi/joserfc/json
latest_known_version: 1.8.0
latest_known_version_source: https://pypi.org/pypi/joserfc/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/joserfc
id: "joserfc"
name: "joserfc"
kind: "package"
ecosystem: "pypi"
vendor: "authlib"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: not-pq
  since_version: null
  algorithm: ECDH-ES, RSA-OAEP
  note: The built-in JWE public-key algorithms in 1.8.0 use classical ECDH or RSA key management. The optional ECDH-1PU draft is also classical. A custom registry is outside this verdict.
  sources:
    - id: search-key-exchange-1
      url: https://raw.githubusercontent.com/authlib/joserfc/1.8.0/docs/guide/algorithms.rst
      title: joserfc 1.8.0 JWE algorithms
      published: null
      accessed: 2026-12-11
      quote: "``joserfc.jwe`` module supports algorithms from RFC7518, and drafts of ``ECDH-1PU``."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The built-in JWS algorithms are classical or symmetric. Extensions may supply others."
  sources:
    - url: "https://raw.githubusercontent.com/authlib/joserfc/main/src/joserfc/_rfc7518/jws_algs.py"
      title: "raw.githubusercontent.com · jws_algs.py"
      published: null
      accessed: "2026-12-03"
      quote: "RSAAlgorithm(256, True)"
summary: The built-in JOSE algorithms use classical public-key cryptography for JWE key management and JWS signatures.
last_verified: 2026-12-11
confidence: "primary"
headline_scope: file-encryption
scope_sources:
  - url: https://pypi.org/pypi/joserfc/json
    title: PyPI publisher metadata for joserfc
    published: null
    accessed: '2026-12-03'
    quote: The ultimate Python library for JOSE RFCs, including JWS, JWE, JWK, JWA, JWT
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/authlib/joserfc/main/src/joserfc/_rfc7518/jws_algs.py
    title: raw.githubusercontent.com · jws_algs.py
    published: null
    accessed: '2026-12-03'
    quote: RSAAlgorithm(256, True)
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/joserfc/1.8.0/json
    title: joserfc 1.8.0 registry dependency declaration
    quote: cryptography>=45.0.1
    published: null
    accessed: '2026-12-03'
scopes:
  - id: file-encryption
    label: JOSE signing and encryption
    operation: file-encryption
    plane: at-rest
    applies_when: Review the package’s key exchange and signature paths where it is used.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: The built-in JWS algorithms are classical or symmetric. Extensions may supply others.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
      - role: local
        capability: key_exchange
        source_refs:
          - search-key-exchange-1
        note: The built-in JWE public-key algorithms in 1.8.0 use classical ECDH or RSA key management. The optional ECDH-1PU draft is also classical. A custom registry is outside this verdict.
        status: not-pq
        basis: primary
        algorithm: ECDH-ES, RSA-OAEP
        since_version: null
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: requirement-1
        role: local
        capability: signatures
        group: cryptography
        target: pypi/cryptography
        version_constraint: cryptography>=45.0.1
        applies_when: Review the package’s key exchange and signature paths where it is used.
        feature: JOSE signature primitives
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 1.8.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: pypi/cryptography
    constraint: ">=45.0.1"
    usage: runtime
    source: https://pypi.org/pypi/joserfc/1.8.0/json
    basis: declared
  - target: pypi/pycryptodome
    constraint: ; extra == "drafts"
    usage: possible
    source: https://pypi.org/pypi/joserfc/1.8.0/json
    basis: declared
---

The built-in JOSE algorithms use classical public-key cryptography for JWE key management and JWS signatures.
