---
schema_version: 3
description: Python bindings for the XML Security Library.
description_source: https://pypi.org/pypi/xmlsec/json
latest_known_version: 1.3.18
latest_known_version_source: https://pypi.org/pypi/xmlsec/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/xmlsec
id: "xmlsec"
name: "xmlsec"
kind: "package"
ecosystem: "pypi"
vendor: "xmlsec"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Check XML encryption via libxmlsec."
  sources:
    - url: "https://pypi.org/pypi/xmlsec/json"
      title: "PyPI publisher metadata for xmlsec"
      published: null
      accessed: "2026-12-03"
      quote: "Python bindings for the XML Security Library"
signatures:
  status: not-pq
  since_version: null
  algorithm: RSA, ECDSA
  note: Python xmlsec exposes RSA-SHA256 and ECDSA-SHA256 XML signature transforms. The linked XML Security Library crypto backend, selected transform and key determine behavior.
  sources:
    - url: https://pypi.org/pypi/xmlsec/json
      title: PyPI publisher metadata for xmlsec
      published: null
      accessed: 2026-12-03
      quote: Python bindings for the XML Security Library
    - url: https://raw.githubusercontent.com/xmlsec/python-xmlsec/1.3.18/src/constants.c
      title: python-xmlsec 1.3.18 RSA signature transform
      published: null
      accessed: 2026-12-10
      quote: TransformRsaSha256, "RSA_SHA256"
    - url: https://raw.githubusercontent.com/xmlsec/python-xmlsec/1.3.18/src/constants.c
      title: python-xmlsec 1.3.18 ECDSA signature transform
      published: null
      accessed: 2026-12-10
      quote: TransformEcdsaSha256, "ECDSA_SHA256"
summary: "Python xmlsec exposes RSA-SHA256 and ECDSA-SHA256 for XML signatures. The XML encryption algorithm remains unverified."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: assertion-signing
scope_sources:
  - url: https://pypi.org/pypi/xmlsec/json
    title: PyPI publisher metadata for xmlsec
    published: null
    accessed: '2026-12-03'
    quote: Python bindings for the XML Security Library
    id: key-exchange-1
  - url: https://pypi.org/pypi/xmlsec/json
    title: PyPI publisher metadata for xmlsec
    published: null
    accessed: '2026-12-03'
    quote: Python bindings for the XML Security Library
    id: signatures-1
scopes:
  - id: assertion-signing
    label: Local SAML and XML signature processing
    operation: assertion-signing
    plane: data
    applies_when: The application uses the XML Security Library through Python xmlsec to process XML signatures.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: pypi/lxml
    constraint: ">=3.8"
    usage: runtime
    source: https://pypi.org/pypi/xmlsec/1.3.18/json
    basis: declared
---

Python xmlsec exposes RSA-SHA256 and ECDSA-SHA256 for XML signatures. The XML encryption algorithm remains unverified.
