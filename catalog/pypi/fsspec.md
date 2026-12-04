---
schema_version: 3
description: File-system specification.
description_source: https://pypi.org/pypi/fsspec/json
latest_known_version: 2026.9.0
latest_known_version_source: https://pypi.org/pypi/fsspec/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/fsspec
id: "fsspec"
name: "fsspec"
kind: "package"
ecosystem: "pypi"
vendor: "Project maintainers"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from optional filesystem backends such as aiohttp or s3fs."
  sources:
    - url: "https://pypi.org/pypi/fsspec/json"
      title: "PyPI publisher metadata for fsspec"
      published: null
      accessed: "2026-12-03"
      quote: "File-system specification"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from optional filesystem backends such as aiohttp or s3fs."
  sources:
    - url: "https://pypi.org/pypi/fsspec/json"
      title: "PyPI publisher metadata for fsspec"
      published: null
      accessed: "2026-12-03"
      quote: "File-system specification"
summary: "Check optional filesystem backends such as aiohttp or s3fs for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/fsspec/json
    title: PyPI publisher metadata for fsspec
    published: null
    accessed: '2026-12-03'
    quote: File-system specification
    id: key-exchange-1
  - url: https://pypi.org/pypi/fsspec/json
    title: PyPI publisher metadata for fsspec
    published: null
    accessed: '2026-12-03'
    quote: File-system specification
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/fsspec/2026.9.0/json
    title: fsspec 2026.9.0 registry dependency declaration
    quote: aiohttp!=4.0.0a0,!=4.0.0a1
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: fsspec HTTP filesystem transport
    operation: tls
    plane: data
    applies_when: Check optional filesystem backends such as aiohttp or s3fs for the effective algorithms.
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
        note: Inherits from optional filesystem backends such as aiohttp or s3fs.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: aiohttp
        target: pypi/aiohttp
        version_constraint: aiohttp!=4.0.0a0,!=4.0.0a1; extra == "http"
        applies_when: Check optional filesystem backends such as aiohttp or s3fs for the effective algorithms.
        feature: Optional HTTP filesystem transport
        source_refs:
          - registry-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The 2026.9.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

Check optional filesystem backends such as aiohttp or s3fs for the effective algorithms.
