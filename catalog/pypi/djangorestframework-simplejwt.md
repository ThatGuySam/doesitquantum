---
schema_version: 2
id: "djangorestframework-simplejwt"
name: "djangorestframework-simplejwt"
kind: "package"
ecosystem: "pypi"
vendor: "jazzband"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/djangorestframework-simplejwt/json"
      title: "PyPI publisher metadata for djangorestframework-simplejwt"
      published: null
      accessed: "2026-12-03"
      quote: "A minimal JSON Web Token authentication plugin for Django REST Framework"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from PyJWT and application-selected JWT algorithm."
  sources:
    - url: "https://pypi.org/pypi/djangorestframework-simplejwt/json"
      title: "PyPI publisher metadata for djangorestframework-simplejwt"
      published: null
      accessed: "2026-12-03"
      quote: "A minimal JSON Web Token authentication plugin for Django REST Framework"
summary: "Check PyJWT and application-selected JWT algorithm for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: token-signing
scope_sources:
  - url: https://pypi.org/pypi/djangorestframework-simplejwt/json
    title: PyPI publisher metadata for djangorestframework-simplejwt
    published: null
    accessed: '2026-12-03'
    quote: A minimal JSON Web Token authentication plugin for Django REST Framework
    id: key-exchange-1
  - url: https://pypi.org/pypi/djangorestframework-simplejwt/json
    title: PyPI publisher metadata for djangorestframework-simplejwt
    published: null
    accessed: '2026-12-03'
    quote: A minimal JSON Web Token authentication plugin for Django REST Framework
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    title: djangorestframework-simplejwt 5.5.1 registry dependency declaration
    quote: pyjwt>=1.7.1
    published: null
    accessed: '2026-12-03'
scopes:
  - id: token-signing
    label: Django REST JWT signing and verification
    operation: token-signing
    plane: data
    applies_when: Check PyJWT and application-selected JWT algorithm for the effective algorithms.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: requirement-1
        role: local
        capability: signatures
        group: pyjwt
        target: pypi/pyjwt
        version_constraint: pyjwt>=1.7.1
        applies_when: Check PyJWT and application-selected JWT algorithm for the effective algorithms.
        feature: JWT implementation
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 5.5.1 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

Check PyJWT and application-selected JWT algorithm for the effective algorithms.
