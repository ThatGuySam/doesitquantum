---
schema_version: 3
description: Package distribution will define the interfaces for the components of docker distribution.
description_source: https://packages.ecosyste.ms/api/v1/registries/proxy.golang.org/packages?sort=dependent_packages_count&order=desc&per_page=100&page=2
latest_known_version: v2.8.3+incompatible
latest_known_version_source: https://proxy.golang.org/github.com/docker/distribution/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The module includes an HTTP registry server and a client for container images.
aliases: []
registry: go/github.com/docker/distribution
id: github.com/docker/distribution
name: github.com/docker/distribution
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The module includes an HTTP registry server and a client for container images.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/docker/distribution
dependencies: []
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/distribution/distribution/v2.8.3/registry/registry.go
    title: Distribution registry TLS listener
    published: null
    accessed: 2026-12-10
    quote: tls.NewListener
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: The module includes an HTTP registry server and a client for container images.
    roles:
      - server
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: server
        capability: key_exchange
        status: unknown
        source_refs: []
      - role: server
        capability: signatures
        status: unknown
        source_refs: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: Distribution registry TLS listener
    operation: tls
    plane: data
    applies_when: Registry serving directly with TLS certificate configuration.
    roles:
      - server
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: server
        capability: key_exchange
        group: transport
        target: go/crypto/tls
        version_constraint: Go standard-library provider in the selected toolchain
        applies_when: Registry serving directly with TLS certificate configuration.
        feature: Distribution registry TLS listener
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: server
        capability: signatures
        group: transport
        target: go/crypto/tls
        version_constraint: Go standard-library provider in the selected toolchain
        applies_when: Registry serving directly with TLS certificate configuration.
        feature: Distribution registry TLS listener
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

The module includes an HTTP registry server and a client for container images.
