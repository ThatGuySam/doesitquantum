---
schema_version: 3
description: A tool for signing Python package distributions.
description_source: https://pypi.org/pypi/sigstore/json
latest_known_version: 4.6.0
latest_known_version_source: https://pypi.org/pypi/sigstore/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/sigstore
id: "sigstore"
name: "sigstore"
kind: "package"
ecosystem: "pypi"
vendor: "sigstore"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from the configured Python HTTPS transport."
  sources:
    - url: "https://pypi.org/pypi/sigstore/json"
      title: "PyPI publisher metadata for sigstore"
      published: null
      accessed: "2026-12-03"
      quote: "A tool for signing Python package distributions"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Check Artifact signing and verification."
  sources:
    - url: "https://pypi.org/pypi/sigstore/json"
      title: "PyPI publisher metadata for sigstore"
      published: null
      accessed: "2026-12-03"
      quote: "A tool for signing Python package distributions"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: code-signing
scope_sources:
  - url: https://pypi.org/pypi/sigstore/json
    title: PyPI publisher metadata for sigstore
    published: null
    accessed: '2026-12-03'
    quote: A tool for signing Python package distributions
    id: key-exchange-1
  - url: https://pypi.org/pypi/sigstore/json
    title: PyPI publisher metadata for sigstore
    published: null
    accessed: '2026-12-03'
    quote: A tool for signing Python package distributions
    id: signatures-1
scopes:
  - id: code-signing
    label: Artifact signing
    operation: code-signing
    plane: update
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
