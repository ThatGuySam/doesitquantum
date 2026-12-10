---
schema_version: 3
description: Package amqp is an AMQP 0.9.1 client with RabbitMQ extensions.
description_source: https://pkg.go.dev/github.com/streadway/amqp
latest_known_version: v1.1.0
latest_known_version_source: https://proxy.golang.org/github.com/streadway/amqp/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: AMQP 0.9.1 client; AMQPS TLS via crypto/tls.
aliases: []
registry: go/github.com/streadway/amqp
id: github.com/streadway/amqp
name: github.com/streadway/amqp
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
summary: AMQP 0.9.1 client; AMQPS TLS via crypto/tls.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/streadway/amqp
dependencies: []
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/streadway/amqp/v1.1.0/connection.go
    title: Streadway AMQP TLS client
    published: null
    accessed: 2026-12-10
    quote: tls.Client
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: AMQP 0.9.1 client; AMQPS TLS via crypto/tls.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs: []
      - role: client
        capability: signatures
        status: unknown
        source_refs: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: Streadway AMQP TLS client
    operation: tls
    plane: data
    applies_when: AMQPS connection using the built-in TLS transport.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: go/crypto/tls
        version_constraint: Go standard-library provider in the selected toolchain
        applies_when: AMQPS connection using the built-in TLS transport.
        feature: Streadway AMQP TLS client
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: go/crypto/tls
        version_constraint: Go standard-library provider in the selected toolchain
        applies_when: AMQPS connection using the built-in TLS transport.
        feature: Streadway AMQP TLS client
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

AMQP 0.9.1 client; AMQPS TLS via crypto/tls.
