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
summary: "M2Crypto delegates TLS and signing operations to OpenSSL. The linked library and selected algorithms remain unverified."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/m2crypto/json
    title: PyPI publisher metadata for m2crypto
    published: null
    accessed: 2026-12-03
    quote: A Python crypto and SSL toolkit
    id: key-exchange-1
  - url: https://pypi.org/pypi/m2crypto/json
    title: PyPI publisher metadata for m2crypto
    published: null
    accessed: 2026-12-03
    quote: A Python crypto and SSL toolkit
    id: signatures-1
  - id: trace-provider-3
    url: https://pypi.org/pypi/m2crypto/0.51.0/json
    title: M2Crypto OpenSSL bindings
    published: null
    accessed: 2026-12-10
    quote: OpenSSL
scopes:
  - id: tls
    label: OpenSSL binding TLS
    operation: tls
    plane: data
    applies_when: A Python client or server uses M2Crypto’s OpenSSL bindings for TLS.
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
  - id: trace-2
    label: M2Crypto OpenSSL bindings
    operation: tls
    plane: data
    applies_when: TLS through the OpenSSL-backed M2Crypto SSL API.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-3
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: tool/openssl
        version_constraint: Linked OpenSSL version and configuration
        applies_when: TLS through the OpenSSL-backed M2Crypto SSL API.
        feature: M2Crypto OpenSSL bindings
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: tool/openssl
        version_constraint: Linked OpenSSL version and configuration
        applies_when: TLS through the OpenSSL-backed M2Crypto SSL API.
        feature: M2Crypto OpenSSL bindings
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: pypi/packaging
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/m2crypto/0.51.0/json
    basis: declared
---

M2Crypto delegates TLS and signing operations to OpenSSL. The linked library and selected algorithms remain unverified.
