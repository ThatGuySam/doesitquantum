---
schema_version: 3
description: Redigo is a Go client for the Redis / Valkey database.
description_source: https://pkg.go.dev/github.com/gomodule/redigo
latest_known_version: v1.9.3
latest_known_version_source: https://proxy.golang.org/github.com/gomodule/redigo/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: Redis client; optional TLS via crypto/tls.
aliases: []
registry: go/github.com/gomodule/redigo
id: github.com/gomodule/redigo
name: github.com/gomodule/redigo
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
summary: Redis client; optional TLS via crypto/tls.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/gomodule/redigo
dependencies:
  - target: go/github.com/stretchr/testify
    constraint: v1.8.4
    usage: runtime
    source: https://proxy.golang.org/github.com/gomodule/redigo/@v/v1.9.3.mod
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/gomodule/redigo/v1.9.3/redis/conn.go
    title: Redigo TLS client
    published: null
    accessed: 2026-12-10
    quote: tls.Client
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: Redis client; optional TLS via crypto/tls.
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
    label: Redigo TLS client
    operation: tls
    plane: data
    applies_when: Redis connection using DialUseTLS or a rediss URL.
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
        applies_when: Redis connection using DialUseTLS or a rediss URL.
        feature: Redigo TLS client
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
        applies_when: Redis connection using DialUseTLS or a rediss URL.
        feature: Redigo TLS client
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

Redis client; optional TLS via crypto/tls.
