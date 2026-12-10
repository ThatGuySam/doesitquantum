---
schema_version: 3
description: A minimal low-level HTTP client.
description_source: https://pypi.org/pypi/httpcore2/json
latest_known_version: 2.18.1
latest_known_version_source: https://pypi.org/pypi/httpcore2/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/httpcore2
id: "httpcore2"
name: "httpcore2"
kind: "package"
ecosystem: "pypi"
vendor: "pydantic"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Python ssl."
  sources:
    - url: "https://pypi.org/pypi/httpcore2/json"
      title: "PyPI publisher metadata for httpcore2"
      published: null
      accessed: "2026-12-03"
      quote: "A minimal low-level HTTP client."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Python ssl."
  sources:
    - url: "https://pypi.org/pypi/httpcore2/json"
      title: "PyPI publisher metadata for httpcore2"
      published: null
      accessed: "2026-12-03"
      quote: "A minimal low-level HTTP client."
summary: "Check Python ssl for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/httpcore2/json
    title: PyPI publisher metadata for httpcore2
    published: null
    accessed: '2026-12-03'
    quote: A minimal low-level HTTP client.
    id: key-exchange-1
  - url: https://pypi.org/pypi/httpcore2/json
    title: PyPI publisher metadata for httpcore2
    published: null
    accessed: '2026-12-03'
    quote: A minimal low-level HTTP client.
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/httpcore2/2.17.1/json
    title: httpcore2 2.17.1 registry dependency declaration
    quote: truststore>=0.10
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: HTTPCore2 outbound HTTPS
    operation: tls
    plane: data
    applies_when: Check Python ssl for the effective algorithms.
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
        note: Inherits from Python ssl.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: requirement-1
        role: client
        capability: signatures
        group: truststore
        target: pypi/truststore
        version_constraint: truststore>=0.10
        applies_when: Check Python ssl for the effective algorithms.
        feature: System certificate verification context
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 2.17.1 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

Check Python ssl for the effective algorithms.
