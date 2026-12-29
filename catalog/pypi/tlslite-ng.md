---
schema_version: 3
description: Pure python implementation of SSL and TLS.
description_source: https://pypi.org/pypi/tlslite-ng/json
latest_known_version: 0.8.2
latest_known_version_source: https://pypi.org/pypi/tlslite-ng/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/tlslite-ng
id: "tlslite-ng"
name: "tlslite-ng"
kind: "package"
ecosystem: "pypi"
vendor: "tlsfuzzer"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The supported groups and TLS handshake settings list classical groups."
  sources:
    - url: "https://raw.githubusercontent.com/tlsfuzzer/tlslite-ng/master/tlslite/handshakesettings.py"
      title: "raw.githubusercontent.com · handshakesettings.py"
      published: null
      accessed: "2026-12-03"
      quote: "list of supported groups in TLS 1.3 as per RFC 8446"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The signature negotiation settings list classical algorithms."
  sources:
    - url: "https://raw.githubusercontent.com/tlsfuzzer/tlslite-ng/master/tlslite/handshakesettings.py"
      title: "raw.githubusercontent.com · handshakesettings.py"
      published: null
      accessed: "2026-12-03"
      quote: "RSA-PKCS#1 v1.5, RSA-PSS, DSA, or ECDSA"
summary: "TLS Lite lists classical TLS key exchange groups and supports RSA, DSA and ECDSA signatures."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/tlsfuzzer/tlslite-ng/master/tlslite/handshakesettings.py
    title: raw.githubusercontent.com · handshakesettings.py
    published: null
    accessed: '2026-12-03'
    quote: list of supported groups in TLS 1.3 as per RFC 8446
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/tlsfuzzer/tlslite-ng/master/tlslite/handshakesettings.py
    title: raw.githubusercontent.com · handshakesettings.py
    published: null
    accessed: '2026-12-03'
    quote: RSA-PKCS#1 v1.5, RSA-PSS, DSA, or ECDSA
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/tlslite-ng/0.8.2/json
    title: tlslite-ng 0.8.2 registry dependency declaration
    quote: ecdsa>=0.18.0b1
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: TLS Lite client and server TLS
    operation: tls
    plane: data
    applies_when: The client or server uses tlslite-ng to negotiate TLS key exchange and signature algorithms.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        status: not-pq
        note: The supported groups and TLS handshake settings list classical groups.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: client
        capability: signatures
        status: not-pq
        note: The signature negotiation settings list classical algorithms.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
      - role: server
        capability: key_exchange
        status: not-pq
        note: The supported groups and TLS handshake settings list classical groups.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: not-pq
        note: The signature negotiation settings list classical algorithms.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: requirement-1
        role: client
        capability: signatures
        group: ecdsa
        target: pypi/ecdsa
        version_constraint: ecdsa>=0.18.0b1
        applies_when: The negotiated TLS signature algorithm uses ECDSA through the Python ecdsa package.
        feature: Classical ECDSA implementation
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.8.2 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: pypi/ecdsa
    constraint: ">=0.18.0b1"
    usage: runtime
    source: https://pypi.org/pypi/tlslite-ng/0.8.2/json
    basis: declared
---

TLS Lite lists classical TLS key exchange groups and supports RSA, DSA and ECDSA signatures.
