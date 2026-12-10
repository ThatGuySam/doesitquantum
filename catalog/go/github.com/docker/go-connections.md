---
schema_version: 3
description: Package connections provides libraries to work with network connections.
description_source: https://packages.ecosyste.ms/api/v1/registries/proxy.golang.org/packages?sort=dependent_packages_count&order=desc&per_page=100&page=2
latest_known_version: v0.8.2
latest_known_version_source: https://proxy.golang.org/github.com/docker/go-connections/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: Socket, proxy and TLS-configuration helpers for Docker clients/daemons; TLS performed by crypto/tls.
aliases: []
registry: go/github.com/docker/go-connections
id: github.com/docker/go-connections
name: github.com/docker/go-connections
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
summary: Socket, proxy and TLS-configuration helpers for Docker clients/daemons; TLS performed by crypto/tls.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/docker/go-connections
dependencies:
  - target: go/github.com/Microsoft/go-winio
    constraint: v0.6.2
    usage: runtime
    source: https://proxy.golang.org/github.com/docker/go-connections/@v/v0.8.2.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.10.0
    usage: runtime
    source: https://proxy.golang.org/github.com/docker/go-connections/@v/v0.8.2.mod
    basis: declared
  - target: go/crypto/tls
    constraint: v0.8.2 tlsconfig.Client or tlsconfig.Server with the returned configuration used by Go crypto/tls
    basis: inferred
    phase: runtime
    usage: possible
    source: https://raw.githubusercontent.com/docker/go-connections/v0.8.2/tlsconfig/config.go
---

Socket, proxy and TLS-configuration helpers for Docker clients/daemons; TLS performed by crypto/tls.
