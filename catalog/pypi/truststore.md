---
schema_version: 3
description: Verify certificates using native system trust stores.
description_source: https://pypi.org/pypi/truststore/json
latest_known_version: 0.10.5
latest_known_version_source: https://pypi.org/pypi/truststore/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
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
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from system TLS integration or Python ssl context."
  sources:
    - url: "https://pypi.org/pypi/truststore/json"
      title: "PyPI publisher metadata for truststore"
      published: null
      accessed: "2026-12-03"
      quote: "Verify certificates using native system trust stores"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from system trust stores and TLS certificate verification."
  sources:
    - url: "https://pypi.org/pypi/truststore/json"
      title: "PyPI publisher metadata for truststore"
      published: null
      accessed: "2026-12-03"
      quote: "Verify certificates using native system trust stores"
summary: "Check system TLS integration or Python ssl context for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: certificate-signing
scope_sources:
  - url: https://pypi.org/pypi/truststore/json
    title: PyPI publisher metadata for truststore
    published: null
    accessed: '2026-12-03'
    quote: Verify certificates using native system trust stores
    id: key-exchange-1
  - url: https://pypi.org/pypi/truststore/json
    title: PyPI publisher metadata for truststore
    published: null
    accessed: '2026-12-03'
    quote: Verify certificates using native system trust stores
    id: signatures-1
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
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies: []
---

Check system TLS integration or Python ssl context for the effective algorithms.
