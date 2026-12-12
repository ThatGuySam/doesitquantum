---
schema_version: 3
description: Verify certificates using native system trust stores.
description_source: https://pypi.org/pypi/truststore/json
latest_known_version: 0.10.5
latest_known_version_source: https://pypi.org/pypi/truststore/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/truststore
id: "truststore"
name: "truststore"
kind: "package"
ecosystem: "pypi"
vendor: "sethmlarson"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The certificate-trust operation does not exchange keys. When an application uses this context for HTTPS, the underlying Python SSL context performs TLS key exchange.
  sources:
    - id: search-key-exchange-1
      url: https://raw.githubusercontent.com/sethmlarson/truststore/v0.10.5/README.md
      title: truststore 0.10.5 README
      published: null
      accessed: 2026-12-11
      quote: Truststore is a library which exposes native system certificate stores (ie "trust stores") through an `ssl.SSLContext`-like API.
    - id: search-key-exchange-2
      url: https://raw.githubusercontent.com/sethmlarson/truststore/v0.10.5/src/truststore/_api.py
      title: truststore 0.10.5 SSL context
      published: null
      accessed: 2026-12-11
      quote: self._ctx = _original_SSLContext(protocol)
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Truststore uses native system certificate verification via Security on macOS, CryptoAPI on Windows and OpenSSL on Linux. The platform build and the received certificate chain are needed to determine signature support.
  sources:
    - id: search-signatures-1
      url: https://raw.githubusercontent.com/sethmlarson/truststore/v0.10.5/README.md
      title: truststore 0.10.5 README
      published: null
      accessed: 2026-12-11
      quote: Truststore is a library which exposes native system certificate stores (ie "trust stores") through an `ssl.SSLContext`-like API.
    - id: search-signatures-2
      url: https://raw.githubusercontent.com/sethmlarson/truststore/v0.10.5/src/truststore/_api.py
      title: truststore 0.10.5 SSL context
      published: null
      accessed: 2026-12-11
      quote: self._ctx = _original_SSLContext(protocol)
summary: Truststore supplies native certificate verification for Python SSL contexts. The underlying TLS stack handles key exchange.
last_verified: 2026-12-11
confidence: "primary"
headline_scope: certificate-signing
scope_sources:
  - url: https://pypi.org/pypi/truststore/json
    title: PyPI publisher metadata for truststore
    published: null
    accessed: 2026-12-03
    quote: Verify certificates using native system trust stores
    id: key-exchange-1
  - url: https://pypi.org/pypi/truststore/json
    title: PyPI publisher metadata for truststore
    published: null
    accessed: 2026-12-03
    quote: Verify certificates using native system trust stores
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/sethmlarson/truststore/main/src/truststore/_api.py
    title: Truststore SSL context
    published: null
    accessed: 2026-12-10
    quote: self._ctx = _original_SSLContext(protocol)
scopes:
  - id: certificate-signing
    label: System certificate trust integration
    operation: certificate-signing
    plane: data
    applies_when: Check system TLS integration or Python ssl context for the effective algorithms.
    roles:
      - local
    role_coverage: partial
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        source_refs:
          - search-key-exchange-1
          - search-key-exchange-2
        note: The certificate-trust operation does not exchange keys. When an application uses this context for HTTPS, the underlying Python SSL context performs TLS key exchange.
        status: not-applicable
        basis: primary
        algorithm: null
        since_version: null
      - role: local
        capability: signatures
        source_refs:
          - search-signatures-1
          - search-signatures-2
        note: Truststore uses native system certificate verification via Security on macOS, CryptoAPI on Windows and OpenSSL on Linux. The platform build and the received certificate chain are needed to determine signature support.
        status: unknown
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: Truststore SSL context
    operation: tls
    plane: data
    applies_when: HTTPS in a Python application using a Truststore SSL context for certificate verification.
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
        target: runtime/python
        version_constraint: CPython ssl transport with native certificate verification where supported
        applies_when: HTTPS in a Python application using a Truststore SSL context for certificate verification.
        feature: Truststore SSL context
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
        target: runtime/python
        version_constraint: CPython ssl transport with native certificate verification where supported
        applies_when: HTTPS in a Python application using a Truststore SSL context for certificate verification.
        feature: Truststore SSL context
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies: []
---

Truststore supplies native certificate verification for Python SSL contexts. The underlying TLS stack handles key exchange.
