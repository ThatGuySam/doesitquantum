---
schema_version: 3
description: A minimal low-level HTTP client.
description_source: https://pypi.org/pypi/httpcore/json
latest_known_version: 1.0.9
latest_known_version_source: https://pypi.org/pypi/httpcore/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/httpcore
id: "httpcore"
name: "httpcore"
kind: "package"
ecosystem: "pypi"
vendor: "encode"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Python ssl."
  sources:
    - url: "https://pypi.org/pypi/httpcore/json"
      title: "PyPI publisher metadata for httpcore"
      published: null
      accessed: "2026-12-03"
      quote: "A minimal low-level HTTP client."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Python ssl."
  sources:
    - url: "https://pypi.org/pypi/httpcore/json"
      title: "PyPI publisher metadata for httpcore"
      published: null
      accessed: "2026-12-03"
      quote: "A minimal low-level HTTP client."
summary: "Check Python ssl for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/httpcore/json
    title: PyPI publisher metadata for httpcore
    published: null
    accessed: '2026-12-03'
    quote: A minimal low-level HTTP client.
    id: key-exchange-1
  - url: https://pypi.org/pypi/httpcore/json
    title: PyPI publisher metadata for httpcore
    published: null
    accessed: '2026-12-03'
    quote: A minimal low-level HTTP client.
    id: signatures-1
  - id: provider-evidence
    url: https://raw.githubusercontent.com/encode/httpcore/master/httpcore/_ssl.py
    title: HTTPCore default SSL context
    published: null
    accessed: '2026-12-03'
    quote: context = ssl.create_default_context()
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: Check Python ssl for the effective algorithms.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        note: The named provider is Python ssl. Verify the linked OpenSSL version and the chosen SSLContext.
        source_refs:
          - provider-evidence
        basis: primary
        since_version: null
        algorithm: null
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: requirement-1
        target: runtime/python
        version_constraint: Installed provider and application settings
        applies_when: Check Python ssl for the effective algorithms.
        feature: TLS group implementation
        source_refs:
          - provider-evidence
        selection: selected
        evaluation:
          status: unresolved
          note: The named provider is Python ssl. Verify the linked OpenSSL version and the chosen SSLContext.
---

Check Python ssl for the effective algorithms.
