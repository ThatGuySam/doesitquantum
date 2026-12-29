---
schema_version: 3
description: Moby is an open-source project created by Docker to enable and accelerate software containerization.
description_source: https://pkg.go.dev/github.com/docker/docker
latest_known_version: v28.5.2+incompatible
latest_known_version_source: https://proxy.golang.org/github.com/docker/docker/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/github.com/docker/docker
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
summary: "Docker daemon and registry connections can use Go TLS settings. The configured transport determines the key exchange and authentication algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/moby/moby
    title: moby/moby repository description
    published: null
    accessed: 2026-12-03
    quote: The Moby Project - a collaborative project for the container ecosystem to assemble container-based systems
    id: key-exchange-1
  - url: https://github.com/moby/moby
    title: moby/moby repository description
    published: null
    accessed: 2026-12-03
    quote: The Moby Project - a collaborative project for the container ecosystem to assemble container-based systems
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/moby/moby/v28.5.2/client/options.go
    title: Docker Go daemon client transport
    published: null
    accessed: 2026-12-10
    quote: transport.TLSClientConfig
scopes:
  - id: tls
    label: Docker daemon and registry TLS
    operation: tls
    plane: data
    applies_when: A Go client connects to a Docker daemon or registry over TLS.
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
  - id: trace-2
    label: Docker Go daemon client transport
    operation: tls
    plane: data
    applies_when: Daemon requests to a TLS endpoint with the TLS client options enabled.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-3
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: go/net/http
        version_constraint: Go standard-library provider in the selected toolchain
        applies_when: Daemon requests to a TLS endpoint with the TLS client options enabled.
        feature: Docker Go daemon client transport
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: go/net/http
        version_constraint: Go standard-library provider in the selected toolchain
        applies_when: Daemon requests to a TLS endpoint with the TLS client options enabled.
        feature: Docker Go daemon client transport
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies: []
---

Docker daemon and registry connections can use Go TLS settings. The configured transport determines the key exchange and authentication algorithms.
