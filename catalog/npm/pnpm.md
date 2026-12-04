---
schema_version: 3
description: Fast, disk space efficient package manager.
description_source: https://registry.npmjs.org/pnpm/latest
latest_known_version: 12.26.0
latest_known_version_source: https://registry.npmjs.org/pnpm/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: npm/pnpm
id: "pnpm"
name: "pnpm"
kind: "package"
ecosystem: "npm"
vendor: "pnpm"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Node.js tls and registry fetch."
  sources:
    - url: "https://registry.npmjs.org/pnpm/latest"
      title: "npm publisher metadata for pnpm"
      published: null
      accessed: "2026-12-03"
      quote: "Fast, disk space efficient package manager"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Node.js tls and registry fetch."
  sources:
    - url: "https://registry.npmjs.org/pnpm/latest"
      title: "npm publisher metadata for pnpm"
      published: null
      accessed: "2026-12-03"
      quote: "Fast, disk space efficient package manager"
summary: "Check Node.js tls and registry fetch for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://registry.npmjs.org/pnpm/latest
    title: npm publisher metadata for pnpm
    published: null
    accessed: '2026-12-03'
    quote: Fast, disk space efficient package manager
    id: key-exchange-1
  - url: https://registry.npmjs.org/pnpm/latest
    title: npm publisher metadata for pnpm
    published: null
    accessed: '2026-12-03'
    quote: Fast, disk space efficient package manager
    id: signatures-1
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: Check Node.js tls and registry fetch for the effective algorithms.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from Node.js tls and registry fetch.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check Node.js tls and registry fetch for the effective algorithms.
