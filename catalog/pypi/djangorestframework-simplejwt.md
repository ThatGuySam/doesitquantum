---
schema_version: 3
description: A minimal JSON Web Token authentication plugin for Django REST Framework.
description_source: https://pypi.org/pypi/djangorestframework-simplejwt/json
latest_known_version: 5.5.1
latest_known_version_source: https://pypi.org/pypi/djangorestframework-simplejwt/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/djangorestframework-simplejwt
dependencies:
  - target: pypi/cryptography
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/cryptography
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/cryptography
    constraint: '>=3.3.1; extra == "crypto"'
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
  - target: pypi/django
    constraint: ">=4.2"
    usage: runtime
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
  - target: pypi/djangorestframework
    constraint: ">=3.14"
    usage: runtime
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
  - target: pypi/freezegun
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/freezegun
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/ipython
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/pre-commit
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/pre-commit
    constraint: ; extra == "lint"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
  - target: pypi/pyjwt
    constraint: ">=1.7.1"
    usage: runtime
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
  - target: pypi/pytest
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-django
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-django
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-watch
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-xdist
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-xdist
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/python-jose
    constraint: ==3.3.0; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/python-jose
    constraint: ==3.3.0; extra == "python-jose"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
  - target: pypi/pyupgrade
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/pyupgrade
    constraint: ; extra == "lint"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
  - target: pypi/ruff
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/ruff
    constraint: ; extra == "lint"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
  - target: pypi/sphinx
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/sphinx
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/sphinx-rtd-theme
    constraint: '>=0.1.9; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/sphinx-rtd-theme
    constraint: '>=0.1.9; extra == "doc"'
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/tox
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/tox
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/twine
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/wheel
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/yesqa
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
    phase: build
  - target: pypi/yesqa
    constraint: ; extra == "lint"
    usage: possible
    source: https://pypi.org/pypi/djangorestframework-simplejwt/5.5.1/json
    basis: declared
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
  status: not-pq
  since_version: null
  algorithm: HS256 by default
  note: Simple JWT 5.5.1 defaults to HS256, a symmetric MAC. Its public-key JWT algorithms with the reviewed stock PyJWT 2.15.1 are classical RSA, ECDSA and EdDSA. A custom PyJWT algorithm registry would require separate review.
  sources:
    - id: search-signatures-1
      url: https://raw.githubusercontent.com/jazzband/djangorestframework-simplejwt/v5.5.1/docs/settings.rst
      title: Simple JWT 5.5.1 settings
      published: null
      accessed: 2026-12-11
      quote: '"ALGORITHM": "HS256"'
    - id: search-signatures-2
      url: https://raw.githubusercontent.com/jazzband/djangorestframework-simplejwt/v5.5.1/rest_framework_simplejwt/backends.py
      title: Simple JWT 5.5.1 token backend
      published: null
      accessed: 2026-12-11
      quote: '"ES512", }.union(algorithms.requires_cryptography)'
    - id: search-signatures-3
      url: https://raw.githubusercontent.com/jpadilla/pyjwt/2.15.1/jwt/algorithms.py
      title: PyJWT 2.15.1 built-in algorithm roster
      published: null
      accessed: 2026-12-11
      quote: requires_cryptography = { "RS256", "RS384", "RS512", "ES256", "ES256K", "ES384", "ES521", "ES512", "PS256", "PS384", "PS512", "EdDSA", }
summary: Simple JWT defaults to HS256 and uses classical public-key signing algorithms with the reviewed stock PyJWT.
last_verified: 2026-12-11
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
    claims:
      - role: local
        capability: signatures
        source_refs:
          - search-signatures-1
          - search-signatures-2
          - search-signatures-3
        note: Simple JWT 5.5.1 defaults to HS256, a symmetric MAC. Its public-key JWT algorithms with the reviewed stock PyJWT 2.15.1 are classical RSA, ECDSA and EdDSA. A custom PyJWT algorithm registry would require separate review.
        status: not-pq
        basis: primary
        algorithm: HS256 by default
        since_version: null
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

Simple JWT defaults to HS256 and uses classical public-key signing algorithms with the reviewed stock PyJWT.
