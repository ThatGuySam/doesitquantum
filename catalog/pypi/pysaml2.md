---
schema_version: 3
description: Python implementation of SAML Version 2 Standard.
description_source: https://pypi.org/pypi/pysaml2/json
latest_known_version: 7.5.5
latest_known_version_source: https://pypi.org/pypi/pysaml2/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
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
  status: not-pq
  since_version: null
  algorithm: RSA-OAEP
  note: PySAML2 7.5.5 uses classical RSA-OAEP for key transport in its default XML assertion-encryption template. HTTP transport is separate.
  sources:
    - id: search-key-exchange-1
      url: https://raw.githubusercontent.com/IdentityPython/pysaml2/v7.5.5/src/saml2/sigver.py
      title: PySAML2 7.5.5 XML encryption template
      published: null
      accessed: 2026-12-11
      quote: key_enc=RSA_OAEP_MGF1P,
    - id: search-key-exchange-2
      url: https://raw.githubusercontent.com/IdentityPython/pysaml2/v7.5.5/src/saml2/sigver.py
      title: PySAML2 7.5.5 RSA key transport identifier
      published: null
      accessed: 2026-12-11
      quote: RSA_OAEP_MGF1P = "http://www.w3.org/2001/04/xmlenc#rsa-oaep-mgf1p"
signatures:
  status: not-pq
  since_version: null
  algorithm: RSA-SHA1 default
  note: PySAML2 7.5.5 defaults to an RSA-SHA1 XML signature template with xmlsec1 as the normal backend. A customized XML-signature algorithm policy requires separate review. This verdict describes the library default.
  sources:
    - id: search-signatures-1
      url: https://raw.githubusercontent.com/IdentityPython/pysaml2/v7.5.5/src/saml2/xmldsig/__init__.py
      title: PySAML2 7.5.5 XML signature algorithm default
      published: null
      accessed: 2026-12-11
      quote: sig_default = SIG_RSA_SHA1
    - id: search-signatures-2
      url: https://raw.githubusercontent.com/IdentityPython/pysaml2/v7.5.5/docs/howto/config.rst
      title: PySAML2 7.5.5 XML crypto backend settings
      published: null
      accessed: 2026-12-11
      quote: The default is ``xmlsec1``.
summary: PySAML2 defaults to classical RSA for XML assertion signing and encryption key transport.
last_verified: 2026-12-11
confidence: "primary"
headline_scope: assertion-encryption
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
    claims:
      - role: local
        capability: signatures
        source_refs:
          - search-signatures-1
          - search-signatures-2
        note: PySAML2 7.5.5 defaults to an RSA-SHA1 XML signature template with xmlsec1 as the normal backend. A customized XML-signature algorithm policy requires separate review. This verdict describes the library default.
        status: not-pq
        basis: primary
        algorithm: RSA-SHA1 default
        since_version: null
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: assertion-encryption
    label: SAML XML assertion encryption
    operation: file-encryption
    plane: data
    applies_when: PySAML2 7.5.5 using the default XML assertion-encryption template.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - search-key-exchange-1
      - search-key-exchange-2
    claims:
      - role: local
        capability: key_exchange
        source_refs:
          - search-key-exchange-1
          - search-key-exchange-2
        note: PySAML2 7.5.5 uses classical RSA-OAEP for key transport in its default XML assertion-encryption template. HTTP transport is separate.
        status: not-pq
        basis: primary
        algorithm: RSA-OAEP
        since_version: null
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: pypi/cryptography
    constraint: ">=46.0.5"
    usage: runtime
    source: https://pypi.org/pypi/pysaml2/7.5.5/json
    basis: declared
  - target: pypi/defusedxml
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/pysaml2/7.5.5/json
    basis: declared
  - target: pypi/paste
    constraint: ; extra == "s2repoze"
    usage: possible
    source: https://pypi.org/pypi/pysaml2/7.5.5/json
    basis: declared
  - target: pypi/pyopenssl
    constraint: ">=26.0.0"
    usage: runtime
    source: https://pypi.org/pypi/pysaml2/7.5.5/json
    basis: declared
  - target: pypi/python-dateutil
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/pysaml2/7.5.5/json
    basis: declared
  - target: pypi/repoze-who
    constraint: ; extra == "s2repoze"
    usage: possible
    source: https://pypi.org/pypi/pysaml2/7.5.5/json
    basis: declared
  - target: pypi/requests
    constraint: <3.0.0,>=2.0.0
    usage: runtime
    source: https://pypi.org/pypi/pysaml2/7.5.5/json
    basis: declared
  - target: pypi/xmlschema
    constraint: <3.0.0,>=2.0.0
    usage: runtime
    source: https://pypi.org/pypi/pysaml2/7.5.5/json
    basis: declared
  - target: pypi/zope-interface
    constraint: ; extra == "s2repoze"
    usage: possible
    source: https://pypi.org/pypi/pysaml2/7.5.5/json
    basis: declared
---

PySAML2 defaults to classical RSA for XML assertion signing and encryption key transport.
