---
schema_version: 3
description: A Go client for the NATS messaging system (https://nats.io).
description_source: https://pkg.go.dev/github.com/nats-io/nats.go
latest_known_version: v1.56.0
latest_known_version_source: https://proxy.golang.org/github.com/nats-io/nats.go/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: NATS client; TLS via crypto/tls and NKey/JWT Ed25519 auth signing via nkeys.
aliases: []
registry: go/github.com/nats-io/nats.go
id: github.com/nats-io/nats.go
name: github.com/nats-io/nats.go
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
  note: "The built-in NKey nonce signer uses the NKeys library. The declared v0.4.16 key pair signs with Ed25519."
  sources:
    - url: https://raw.githubusercontent.com/nats-io/nkeys/v0.4.16/keypair.go
      title: "NKeys v0.4.16 key pair signing"
      published: null
      accessed: 2026-12-28
      quote: "return ed25519.Sign(priv, input), nil"
    - url: https://proxy.golang.org/github.com/nats-io/nats.go/@v/v1.56.0.mod
      title: "NATS Go v1.56.0 module requirements"
      published: null
      accessed: 2026-12-28
      quote: "github.com/nats-io/nkeys v0.4.16"
    - url: https://raw.githubusercontent.com/nats-io/nats.go/v1.56.0/nats.go
      title: "NATS Go v1.56.0 nonce signing"
      published: null
      accessed: 2026-12-28
      quote: "sig, _ := kp.Sign(nonce)"
summary: NATS client; TLS via crypto/tls and NKey/JWT Ed25519 auth signing via nkeys.
last_verified: 2026-12-28
confidence: primary
upstream_url: https://github.com/nats-io/nats.go
dependencies:
  - target: go/github.com/klauspost/compress
    constraint: v1.20.0
    usage: runtime
    source: https://proxy.golang.org/github.com/nats-io/nats.go/@v/v1.56.0.mod
    basis: declared
  - target: go/github.com/nats-io/nkeys
    constraint: v0.4.16
    usage: runtime
    source: https://proxy.golang.org/github.com/nats-io/nats.go/@v/v1.56.0.mod
    basis: declared
  - target: go/github.com/nats-io/nuid
    constraint: v1.0.1
    usage: runtime
    source: https://proxy.golang.org/github.com/nats-io/nats.go/@v/v1.56.0.mod
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/nats-io/nats.go/v1.56.0/nats.go
    title: NATS Go TLS client
    published: null
    accessed: 2026-12-10
    quote: tls.Client
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: NATS client; TLS via crypto/tls and NKey/JWT Ed25519 auth signing via nkeys.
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
    label: NATS Go TLS client
    operation: tls
    plane: data
    applies_when: NATS connection with TLS enabled.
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
        applies_when: NATS connection with TLS enabled.
        feature: NATS Go TLS client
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
        applies_when: NATS connection with TLS enabled.
        feature: NATS Go TLS client
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

NATS client; TLS via crypto/tls and NKey/JWT Ed25519 auth signing via nkeys.
