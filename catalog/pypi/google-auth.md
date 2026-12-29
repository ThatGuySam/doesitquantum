---
schema_version: 3
description: Google Authentication Library.
description_source: https://pypi.org/pypi/google-auth/json
latest_known_version: 2.63.7
latest_known_version_source: https://pypi.org/pypi/google-auth/json
latest_known_version_checked: 2026-12-16
status_changed: 2026-12-11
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
  status: not-applicable
  since_version: null
  algorithm: null
  note: The local JWT signing operation does not exchange keys. OAuth HTTPS requests use a separate transport, such as AuthorizedSession over Requests, whose TLS algorithms depend on the configured client and peer.
  sources:
    - id: search-key-exchange-1
      url: https://raw.githubusercontent.com/googleapis/google-cloud-python/google-auth-v2.63.7/packages/google-auth/google/auth/jwt.py
      title: Google Auth 2.63.7 JWT encoder
      published: null
      accessed: 2026-12-18
      quote: signature = signer.sign(signing_input)
    - id: search-key-exchange-2
      url: https://raw.githubusercontent.com/googleapis/google-cloud-python/google-auth-v2.63.7/packages/google-auth/google/auth/transport/requests.py
      title: Google Auth 2.63.7 Requests transport
      published: null
      accessed: 2026-12-18
      quote: "class AuthorizedSession(requests.Session):"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The service-account JWT signer uses RSA or classical elliptic curves."
  sources:
    - url: "https://raw.githubusercontent.com/googleapis/google-cloud-python/google-auth-v2.63.7/packages/google-auth/google/auth/crypt/rsa.py"
      title: "Google Auth 2.63.7 RSA signer and verifier source"
      published: null
      accessed: "2026-12-18"
      quote: "RSA cryptography signer and verifier."
summary: Google Auth signs service-account JWTs with classical algorithms. HTTPS key exchange depends on the configured transport.
last_verified: 2026-12-18
confidence: "primary"
headline_scope: token-signing
scope_sources:
  - url: https://pypi.org/pypi/google-auth/json
    title: PyPI publisher metadata for google-auth
    published: null
    accessed: '2026-12-03'
    quote: Google Authentication Library
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/googleapis/google-cloud-python/google-auth-v2.63.7/packages/google-auth/google/auth/crypt/rsa.py
    title: Google Auth 2.63.7 RSA signer and verifier source
    published: null
    accessed: '2026-12-18'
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
      - role: local
        capability: key_exchange
        source_refs:
          - search-key-exchange-1
          - search-key-exchange-2
        note: The local JWT signing operation does not exchange keys. OAuth HTTPS requests use a separate transport, such as AuthorizedSession over Requests, whose TLS algorithms depend on the configured client and peer.
        status: not-applicable
        basis: primary
        algorithm: null
        since_version: null
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: pypi/aiohttp
    constraint: <4.0.0,>=3.8.0; python_version < "3.14" and extra == "aiohttp"
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
  - target: pypi/aiohttp
    constraint: <4.0.0,>=3.8.0; python_version < "3.14" and extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
    phase: build
  - target: pypi/aiohttp
    constraint: <4.0.0,>=3.9.0; python_version >= "3.14" and extra == "aiohttp"
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
  - target: pypi/aiohttp
    constraint: <4.0.0,>=3.9.0; python_version >= "3.14" and extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
    phase: build
  - target: pypi/aioresponses
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
    phase: build
  - target: pypi/cryptography
    constraint: '>=38.0.3; python_version < "3.14"'
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
  - target: pypi/cryptography
    constraint: '>=38.0.3; python_version < "3.14" and extra == "cryptography"'
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
  - target: pypi/cryptography
    constraint: '>=38.0.3; python_version < "3.14" and extra == "enterprise-cert"'
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
  - target: pypi/cryptography
    constraint: '>=38.0.3; python_version < "3.14" and extra == "pyopenssl"'
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
  - target: pypi/cryptography
    constraint: '>=41.0.5; python_version >= "3.14"'
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
  - target: pypi/cryptography
    constraint: '>=41.0.5; python_version >= "3.14" and extra == "cryptography"'
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
  - target: pypi/cryptography
    constraint: '>=41.0.5; python_version >= "3.14" and extra == "enterprise-cert"'
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
  - target: pypi/cryptography
    constraint: '>=41.0.5; python_version >= "3.14" and extra == "pyopenssl"'
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
  - target: pypi/flask
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
    phase: build
  - target: pypi/freezegun
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
    phase: build
  - target: pypi/grpcio
    constraint: <2.0.0,>=1.59.0; python_version < "3.14" and extra == "grpc"
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
  - target: pypi/grpcio
    constraint: <2.0.0,>=1.59.0; python_version < "3.14" and extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
    phase: build
  - target: pypi/grpcio
    constraint: <2.0.0,>=1.75.1; python_version >= "3.14" and extra == "grpc"
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
  - target: pypi/grpcio
    constraint: <2.0.0,>=1.75.1; python_version >= "3.14" and extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
    phase: build
  - target: pypi/packaging
    constraint: '>=20.0; extra == "testing"'
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
    phase: build
  - target: pypi/packaging
    constraint: '>=20.0; extra == "urllib3"'
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
  - target: pypi/pyasn1-modules
    constraint: ">=0.2.1"
    usage: runtime
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
  - target: pypi/pyjwt
    constraint: '>=2.0; extra == "pyjwt"'
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
  - target: pypi/pyjwt
    constraint: '>=2.0; extra == "testing"'
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
    phase: build
  - target: pypi/pytest-asyncio
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
    phase: build
  - target: pypi/pytest-localserver
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
    phase: build
  - target: pypi/pyu2f
    constraint: '>=0.1.5; extra == "reauth"'
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
  - target: pypi/pyu2f
    constraint: '>=0.1.5; extra == "testing"'
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
    phase: build
  - target: pypi/requests
    constraint: <3.0.0,>=2.30.0; extra == "aiohttp"
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
  - target: pypi/requests
    constraint: <3.0.0,>=2.30.0; extra == "requests"
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
  - target: pypi/requests
    constraint: <3.0.0,>=2.30.0; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
    phase: build
  - target: pypi/responses
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
    phase: build
  - target: pypi/urllib3
    constraint: <3.0.0,>=1.26.15; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
    phase: build
  - target: pypi/urllib3
    constraint: <3.0.0,>=1.26.15; extra == "urllib3"
    usage: possible
    source: https://pypi.org/pypi/google-auth/2.63.7/json
    basis: declared
statement_hosts:
  - raw.githubusercontent.com/googleapis
statements:
  - url: https://raw.githubusercontent.com/googleapis/google-cloud-python/google-auth-v2.63.7/packages/google-auth/google/auth/transport/grpc.py
    title: Google Auth plans to require grpcio 1.83.0 in April 2027
    publisher: Google
    kind: roadmap
    published: null
    accessed: 2026-12-18
    quote: "grpcio < 1.83.0 does not support Post-Quantum Cryptography (PQC). \"\n            \"Support for non-PQC environments is deprecated. In April 2027, \"\n            \"google-auth will raise its minimum requirements \"\n            \"to enforce grpcio >= 1.83.0."
---

Google Auth signs service-account JWTs with classical algorithms. HTTPS key exchange depends on the configured transport.

Google Auth 2.63.7 warns that its gRPC transport will require grpcio 1.83.0 or later in April 2027. The warning concerns transport security. The rating covers local JWT signing.

## Official statements

- [Google Auth plans to require grpcio 1.83.0 in April 2027](<https://raw.githubusercontent.com/googleapis/google-cloud-python/google-auth-v2.63.7/packages/google-auth/google/auth/transport/grpc.py>) · read 2026-12-18
