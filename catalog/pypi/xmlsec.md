---
schema_version: 3
description: Python bindings for the XML Security Library.
description_source: https://pypi.org/pypi/xmlsec/json
latest_known_version: 1.3.18
latest_known_version_source: https://pypi.org/pypi/xmlsec/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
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
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Check XML signatures via libxmlsec."
  sources:
    - url: "https://pypi.org/pypi/xmlsec/json"
      title: "PyPI publisher metadata for xmlsec"
      published: null
      accessed: "2026-12-03"
      quote: "Python bindings for the XML Security Library"
summary: "Review the package’s key exchange and signature paths where it is used."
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
    applies_when: Review the package’s key exchange and signature paths where it is used.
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

Review the package’s key exchange and signature paths where it is used.
