---
schema_version: 3
description: Saml Python Toolkit.
description_source: https://pypi.org/pypi/python3-saml/json
latest_known_version: 1.16.0
latest_known_version_source: https://pypi.org/pypi/python3-saml/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/python3-saml
id: "python3-saml"
name: "python3-saml"
kind: "package"
ecosystem: "pypi"
vendor: "SAML-Toolkits"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The SAML XML encryption path uses RSA key wrapping."
  sources:
    - url: "https://raw.githubusercontent.com/SAML-Toolkits/python3-saml/master/src/onelogin/saml2/constants.py"
      title: "raw.githubusercontent.com · constants.py"
      published: null
      accessed: "2026-12-03"
      quote: "RSA_OAEP_MGF1P"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The built-in XML signature algorithm set is classical."
  sources:
    - url: "https://raw.githubusercontent.com/SAML-Toolkits/python3-saml/master/src/onelogin/saml2/constants.py"
      title: "raw.githubusercontent.com · constants.py"
      published: null
      accessed: "2026-12-03"
      quote: "RSA_SHA256"
summary: "The python3-saml toolkit supports RSA-OAEP for XML key wrapping and RSA with SHA-256 for XML signatures."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: assertion-signing
scope_sources:
  - url: https://raw.githubusercontent.com/SAML-Toolkits/python3-saml/master/src/onelogin/saml2/constants.py
    title: raw.githubusercontent.com · constants.py
    published: null
    accessed: 2026-12-03
    quote: RSA_OAEP_MGF1P
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/SAML-Toolkits/python3-saml/master/src/onelogin/saml2/constants.py
    title: raw.githubusercontent.com · constants.py
    published: null
    accessed: 2026-12-03
    quote: RSA_SHA256
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/SAML-Toolkits/python3-saml/v1.16.0/setup.py
    title: Python SAML XML signature provider
    published: null
    accessed: 2026-12-10
    quote: xmlsec>=1.3.9
scopes:
  - id: assertion-signing
    label: Local SAML and XML signature processing
    operation: assertion-signing
    plane: data
    applies_when: The application uses python3-saml to process encrypted or signed SAML assertions.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: The SAML XML encryption path uses RSA key wrapping.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: The built-in XML signature algorithm set is classical.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: Python SAML XML signature provider
    operation: saml
    plane: data
    applies_when: SAML XML signatures processed using the installed xmlsec dependency.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-3
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: signatures
        group: transport
        target: pypi/xmlsec
        version_constraint: xmlsec>=1.3.9 and its linked XML Security Library
        applies_when: SAML XML signatures processed using the installed xmlsec dependency.
        feature: Python SAML XML signature provider
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies: []
---

The python3-saml toolkit supports RSA-OAEP for XML key wrapping and RSA with SHA-256 for XML signatures.
