---
schema_version: 3
description: Python implementation of SAML Version 2 Standard.
description_source: https://pypi.org/pypi/pysaml2/json
latest_known_version: 7.5.5
latest_known_version_source: https://pypi.org/pypi/pysaml2/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/pysaml2
id: "pysaml2"
name: "pysaml2"
kind: "package"
ecosystem: "pypi"
vendor: "IdentityPython"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Check SAML XML encryption via xmlsec."
  sources:
    - url: "https://pypi.org/pypi/pysaml2/json"
      title: "PyPI publisher metadata for pysaml2"
      published: null
      accessed: "2026-12-03"
      quote: "Python implementation of SAML Version 2 Standard"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Check SAML XML signatures via xmlsec."
  sources:
    - url: "https://pypi.org/pypi/pysaml2/json"
      title: "PyPI publisher metadata for pysaml2"
      published: null
      accessed: "2026-12-03"
      quote: "Python implementation of SAML Version 2 Standard"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: assertion-signing
scope_sources:
  - url: https://pypi.org/pypi/pysaml2/json
    title: PyPI publisher metadata for pysaml2
    published: null
    accessed: '2026-12-03'
    quote: Python implementation of SAML Version 2 Standard
    id: key-exchange-1
  - url: https://pypi.org/pypi/pysaml2/json
    title: PyPI publisher metadata for pysaml2
    published: null
    accessed: '2026-12-03'
    quote: Python implementation of SAML Version 2 Standard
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
---

Review the package’s key exchange and signature paths where it is used.
