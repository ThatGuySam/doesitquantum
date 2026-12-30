---
schema_version: 3
description: The Kubernetes streaming module provides HTTP stream upgrades and SPDY and WebSocket helpers.
description_source: https://raw.githubusercontent.com/kubernetes/streaming/c0608bcbb62928833bccf83f4e4ab5f76bef86e7/README.md
latest_known_version: v0.38.0
latest_known_version_source: https://proxy.golang.org/k8s.io/streaming/@latest
latest_known_version_checked: 2026-12-30
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The SPDY transport can open TLS connections using a supplied Go TLS configuration.
aliases: []
registry: go/k8s.io/streaming
id: k8s.io/streaming
name: k8s.io/streaming
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The Go build, TLS client settings and server determine the group negotiated for the upgraded connection.
  sources:
    - url: https://raw.githubusercontent.com/kubernetes/streaming/c0608bcbb62928833bccf83f4e4ab5f76bef86e7/README.md
      title: k8s.io/streaming v0.38.0 README
      published: null
      accessed: 2026-12-28
      quote: |-
        This repository contains the Kubernetes HTTP streaming transport primitives used for:

        - generic stream upgrade negotiation
        - SPDY stream connections and round-tripping
        - WebSocket channel streaming helpers
    - url: https://raw.githubusercontent.com/kubernetes/streaming/c0608bcbb62928833bccf83f4e4ab5f76bef86e7/pkg/httpstream/spdy/roundtripper.go
      title: k8s.io/streaming v0.38.0 pkg/httpstream/spdy/roundtripper.go
      published: null
      accessed: 2026-12-29
      quote: |-
        NewRoundTripper creates a new SpdyRoundTripper that will use the specified
        // tlsConfig.
    - url: https://raw.githubusercontent.com/kubernetes/streaming/c0608bcbb62928833bccf83f4e4ab5f76bef86e7/pkg/httpstream/spdy/roundtripper.go
      title: "k8s.io/streaming v0.38.0 SPDY TLS client"
      published: null
      accessed: 2026-12-30
      quote: "tlsConn := tls.Client(rwc, tlsConfig)"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The remote server and its certificate chain determine the signatures used for authentication.
  sources:
    - url: https://raw.githubusercontent.com/kubernetes/streaming/c0608bcbb62928833bccf83f4e4ab5f76bef86e7/README.md
      title: k8s.io/streaming v0.38.0 README
      published: null
      accessed: 2026-12-28
      quote: |-
        This repository contains the Kubernetes HTTP streaming transport primitives used for:

        - generic stream upgrade negotiation
        - SPDY stream connections and round-tripping
        - WebSocket channel streaming helpers
    - url: https://raw.githubusercontent.com/kubernetes/streaming/c0608bcbb62928833bccf83f4e4ab5f76bef86e7/pkg/httpstream/spdy/roundtripper.go
      title: k8s.io/streaming v0.38.0 pkg/httpstream/spdy/roundtripper.go
      published: null
      accessed: 2026-12-29
      quote: |-
        NewRoundTripper creates a new SpdyRoundTripper that will use the specified
        // tlsConfig.
summary: The SPDY transport accepts Go TLS settings. Key exchange and certificate signatures remain unknown.
last_verified: 2026-12-30
confidence: unverified
upstream_url: https://github.com/kubernetes/streaming
dependencies:
  - target: go/github.com/armon/go-socks5
    constraint: v0.0.0-20160902184237-e75332964ef5
    usage: runtime
    source: https://proxy.golang.org/k8s.io/streaming/@v/v0.38.0.mod
    basis: declared
    phase: build
  - target: go/github.com/moby/spdystream
    constraint: v0.5.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/streaming/@v/v0.38.0.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.63.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/streaming/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/klog/v2
    constraint: v2.140.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/streaming/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/utils
    constraint: v0.0.0-20260626114624-be93311217bd
    usage: runtime
    source: https://proxy.golang.org/k8s.io/streaming/@v/v0.38.0.mod
    basis: declared
---

The SPDY transport accepts Go TLS settings. Key exchange and certificate signatures remain unknown.

The [SPDY transport](https://raw.githubusercontent.com/kubernetes/streaming/c0608bcbb62928833bccf83f4e4ab5f76bef86e7/pkg/httpstream/spdy/roundtripper.go) documents the TLS configuration accepted by `NewRoundTripper`. The result depends on how the application builds and configures that transport.
