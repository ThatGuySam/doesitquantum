---
schema_version: 3
description: "Testcontainers for Go starts and cleans up containers for automated tests."
description_source: https://raw.githubusercontent.com/testcontainers/testcontainers-go/v0.45.0/README.md
latest_known_version: v0.45.0
latest_known_version_source: https://proxy.golang.org/github.com/testcontainers/testcontainers-go/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The package uses the Docker API client and can probe network ports for container readiness.
aliases: []
registry: go/github.com/testcontainers/testcontainers-go
id: github.com/testcontainers/testcontainers-go
name: github.com/testcontainers/testcontainers-go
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
summary: The package uses the Docker API client and can probe network ports for container readiness.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/testcontainers/testcontainers-go
dependencies:
  - target: go/dario.cat/mergo
    constraint: v1.0.2
    usage: runtime
    source: https://proxy.golang.org/github.com/testcontainers/testcontainers-go/@v/v0.45.0.mod
    basis: declared
  - target: go/github.com/cenkalti/backoff/v4
    constraint: v4.3.0
    usage: runtime
    source: https://proxy.golang.org/github.com/testcontainers/testcontainers-go/@v/v0.45.0.mod
    basis: declared
  - target: go/github.com/containerd/errdefs
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/github.com/testcontainers/testcontainers-go/@v/v0.45.0.mod
    basis: declared
  - target: go/github.com/containerd/platforms
    constraint: v0.2.1
    usage: runtime
    source: https://proxy.golang.org/github.com/testcontainers/testcontainers-go/@v/v0.45.0.mod
    basis: declared
  - target: go/github.com/cpuguy83/dockercfg
    constraint: v0.3.2
    usage: runtime
    source: https://proxy.golang.org/github.com/testcontainers/testcontainers-go/@v/v0.45.0.mod
    basis: declared
  - target: go/github.com/google/uuid
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/github.com/testcontainers/testcontainers-go/@v/v0.45.0.mod
    basis: declared
  - target: go/github.com/magiconair/properties
    constraint: v1.18.12
    usage: runtime
    source: https://proxy.golang.org/github.com/testcontainers/testcontainers-go/@v/v0.45.0.mod
    basis: declared
  - target: go/github.com/moby/go-archive
    constraint: v0.3.3
    usage: runtime
    source: https://proxy.golang.org/github.com/testcontainers/testcontainers-go/@v/v0.45.0.mod
    basis: declared
  - target: go/github.com/moby/moby/api
    constraint: v1.56.1
    usage: runtime
    source: https://proxy.golang.org/github.com/testcontainers/testcontainers-go/@v/v0.45.0.mod
    basis: declared
  - target: go/github.com/moby/moby/client
    constraint: v0.6.2
    usage: runtime
    source: https://proxy.golang.org/github.com/testcontainers/testcontainers-go/@v/v0.45.0.mod
    basis: declared
  - target: go/github.com/moby/patternmatcher
    constraint: v0.6.1
    usage: runtime
    source: https://proxy.golang.org/github.com/testcontainers/testcontainers-go/@v/v0.45.0.mod
    basis: declared
  - target: go/github.com/opencontainers/image-spec
    constraint: v1.1.1
    usage: runtime
    source: https://proxy.golang.org/github.com/testcontainers/testcontainers-go/@v/v0.45.0.mod
    basis: declared
  - target: go/github.com/shirou/gopsutil/v4
    constraint: v4.26.6
    usage: runtime
    source: https://proxy.golang.org/github.com/testcontainers/testcontainers-go/@v/v0.45.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/github.com/testcontainers/testcontainers-go/@v/v0.45.0.mod
    basis: declared
  - target: go/golang.org/x/crypto
    constraint: v0.58.0
    usage: runtime
    source: https://proxy.golang.org/github.com/testcontainers/testcontainers-go/@v/v0.45.0.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.49.0
    usage: runtime
    source: https://proxy.golang.org/github.com/testcontainers/testcontainers-go/@v/v0.45.0.mod
    basis: declared
---

The package uses the Docker API client and can probe network ports for container readiness.
