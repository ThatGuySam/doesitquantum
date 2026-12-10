---
schema_version: 3
description: Turn a function into an http.Agent instance.
description_source: https://registry.npmjs.org/agent-base/latest
latest_known_version: 9.0.0
latest_known_version_source: https://registry.npmjs.org/agent-base/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: npm/agent-base
id: "agent-base"
name: "agent-base"
kind: "package"
ecosystem: "npm"
vendor: "TooTallNate"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Node.js tls for secure endpoints."
  sources:
    - url: "https://registry.npmjs.org/agent-base/latest"
      title: "npm publisher metadata for agent-base"
      published: null
      accessed: "2026-12-03"
      quote: "Turn a function into an `http.Agent` instance"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Node.js tls for secure endpoints."
  sources:
    - url: "https://registry.npmjs.org/agent-base/latest"
      title: "npm publisher metadata for agent-base"
      published: null
      accessed: "2026-12-03"
      quote: "Turn a function into an `http.Agent` instance"
summary: "Check Node.js tls for secure endpoints for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://registry.npmjs.org/agent-base/latest
    title: npm publisher metadata for agent-base
    published: null
    accessed: '2026-12-03'
    quote: Turn a function into an `http.Agent` instance
    id: key-exchange-1
  - url: https://registry.npmjs.org/agent-base/latest
    title: npm publisher metadata for agent-base
    published: null
    accessed: '2026-12-03'
    quote: Turn a function into an `http.Agent` instance
    id: signatures-1
scopes:
  - id: tls
    label: TLS connection through the Node Agent
    operation: tls
    plane: data
    applies_when: Check Node.js tls for secure endpoints for the effective algorithms.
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
        note: Inherits from Node.js tls for secure endpoints.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies: []
---

Check Node.js tls for secure endpoints for the effective algorithms.
