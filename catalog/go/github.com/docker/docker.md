---
schema_version: 2
id: "github.com/docker/docker"
name: "github.com/docker/docker"
kind: "package"
ecosystem: "go"
vendor: "moby"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go crypto/tls for daemon and registry transport."
  sources:
    - url: "https://github.com/moby/moby"
      title: "moby/moby repository description"
      published: null
      accessed: "2026-12-03"
      quote: "The Moby Project - a collaborative project for the container ecosystem to assemble container-based systems"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go crypto/tls for daemon and registry transport."
  sources:
    - url: "https://github.com/moby/moby"
      title: "moby/moby repository description"
      published: null
      accessed: "2026-12-03"
      quote: "The Moby Project - a collaborative project for the container ecosystem to assemble container-based systems"
summary: "Check Go crypto/tls for daemon and registry transport for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/moby/moby
    title: moby/moby repository description
    published: null
    accessed: '2026-12-03'
    quote: The Moby Project - a collaborative project for the container ecosystem to assemble container-based systems
    id: key-exchange-1
  - url: https://github.com/moby/moby
    title: moby/moby repository description
    published: null
    accessed: '2026-12-03'
    quote: The Moby Project - a collaborative project for the container ecosystem to assemble container-based systems
    id: signatures-1
scopes:
  - id: tls
    label: Docker daemon and registry TLS
    operation: tls
    plane: data
    applies_when: Check Go crypto/tls for daemon and registry transport for the effective algorithms.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from Go crypto/tls for daemon and registry transport.
        source_refs:
          - key-exchange-1
      - role: server
        capability: key_exchange
        status: unknown
        note: Inherits from Go crypto/tls for daemon and registry transport.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check Go crypto/tls for daemon and registry transport for the effective algorithms.
