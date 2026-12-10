---
schema_version: 3
description: A Python crypto and SSL toolkit.
description_source: https://pypi.org/pypi/m2crypto/json
latest_known_version: 0.51.0
latest_known_version_source: https://pypi.org/pypi/m2crypto/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/m2crypto
id: "m2crypto"
name: "m2crypto"
kind: "package"
ecosystem: "pypi"
vendor: "mcepl"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Check TLS and encryption APIs backed by OpenSSL."
  sources:
    - url: "https://pypi.org/pypi/m2crypto/json"
      title: "PyPI publisher metadata for m2crypto"
      published: null
      accessed: "2026-12-03"
      quote: "A Python crypto and SSL toolkit"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Check Signature APIs backed by OpenSSL."
  sources:
    - url: "https://pypi.org/pypi/m2crypto/json"
      title: "PyPI publisher metadata for m2crypto"
      published: null
      accessed: "2026-12-03"
      quote: "A Python crypto and SSL toolkit"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/m2crypto/json
    title: PyPI publisher metadata for m2crypto
    published: null
    accessed: '2026-12-03'
    quote: A Python crypto and SSL toolkit
    id: key-exchange-1
  - url: https://pypi.org/pypi/m2crypto/json
    title: PyPI publisher metadata for m2crypto
    published: null
    accessed: '2026-12-03'
    quote: A Python crypto and SSL toolkit
    id: signatures-1
scopes:
  - id: tls
    label: OpenSSL binding TLS
    operation: tls
    plane: data
    applies_when: Review the package’s key exchange and signature paths where it is used.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Check TLS and encryption APIs backed by OpenSSL.
        source_refs:
          - key-exchange-1
      - role: server
        capability: key_exchange
        status: unknown
        note: Check TLS and encryption APIs backed by OpenSSL.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: pypi/packaging
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/m2crypto/0.51.0/json
    basis: declared
---

Review the package’s key exchange and signature paths where it is used.
