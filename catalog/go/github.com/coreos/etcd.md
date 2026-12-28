---
schema_version: 3
description: "etcd stores configuration and service discovery data in a distributed key-value store."
description_source: https://raw.githubusercontent.com/coreos/etcd/v2.3.8/README.md
latest_known_version: v2.3.8+incompatible
latest_known_version_source: https://proxy.golang.org/github.com/coreos/etcd/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The legacy etcd module includes the server and its TLS transports for client and peer communication.
aliases: []
registry: go/github.com/coreos/etcd
id: github.com/coreos/etcd
name: github.com/coreos/etcd
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: yes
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
summary: The legacy etcd module includes the server and its TLS transports for client and peer communication.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/coreos/etcd
dependencies: []
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/etcd-io/etcd/v2.3.8/pkg/transport/listener.go
    title: etcd v2 TLS listener
    published: null
    accessed: 2026-12-10
    quote: tls.NewListener
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: The legacy etcd module includes the server and its TLS transports for client and peer communication.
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
    label: etcd v2 TLS listener
    operation: tls
    plane: data
    applies_when: TLS-enabled etcd v2 listener.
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
        applies_when: TLS-enabled etcd v2 listener.
        feature: etcd v2 TLS listener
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
        applies_when: TLS-enabled etcd v2 listener.
        feature: etcd v2 TLS listener
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

The legacy etcd module includes the server and its TLS transports for client and peer communication.
