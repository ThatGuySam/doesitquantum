---
schema_version: 3
description: PyMongo - the Official MongoDB Python driver.
description_source: https://pypi.org/pypi/pymongo/json
latest_known_version: 4.20.2
latest_known_version_source: https://pypi.org/pypi/pymongo/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/pymongo
id: "pymongo"
name: "pymongo"
kind: "package"
ecosystem: "pypi"
vendor: "mongodb"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Python ssl or PyOpenSSL."
  sources:
    - url: "https://pypi.org/pypi/pymongo/json"
      title: "PyPI publisher metadata for pymongo"
      published: null
      accessed: "2026-12-03"
      quote: "PyMongo - the Official MongoDB Python driver"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Python ssl or PyOpenSSL."
  sources:
    - url: "https://pypi.org/pypi/pymongo/json"
      title: "PyPI publisher metadata for pymongo"
      published: null
      accessed: "2026-12-03"
      quote: "PyMongo - the Official MongoDB Python driver"
summary: "Check Python ssl or PyOpenSSL for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/pymongo/json
    title: PyPI publisher metadata for pymongo
    published: null
    accessed: '2026-12-03'
    quote: PyMongo - the Official MongoDB Python driver
    id: key-exchange-1
  - url: https://pypi.org/pypi/pymongo/json
    title: PyPI publisher metadata for pymongo
    published: null
    accessed: '2026-12-03'
    quote: PyMongo - the Official MongoDB Python driver
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/pymongo/4.20.2/json
    title: pymongo 4.20.2 registry dependency declaration
    quote: pyopenssl>=26.2.0
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: PyMongo TLS with OCSP extra
    operation: tls
    plane: data
    applies_when: The optional PyOpenSSL-based OCSP transport. Default Python ssl and data encryption have separate paths.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from Python ssl or PyOpenSSL.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: pyopenssl
        target: pypi/pyopenssl
        version_constraint: pyopenssl>=26.2.0; extra == "ocsp"
        applies_when: The optional PyOpenSSL-based OCSP transport. Default Python ssl and data encryption have separate paths.
        feature: OCSP TLS provider
        source_refs:
          - registry-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The 4.20.2 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

Check Python ssl or PyOpenSSL for the effective algorithms.
