---
schema_version: 3
description: Package clientgo is the official Go client for the Kubernetes API.
description_source: https://pkg.go.dev/k8s.io/client-go
latest_known_version: v0.38.0
latest_known_version_source: https://proxy.golang.org/k8s.io/client-go/@latest
latest_known_version_checked: 2026-12-17
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/k8s.io/client-go
id: "k8s.io/client-go"
name: "k8s.io/client-go"
kind: "package"
ecosystem: "go"
vendor: "kubernetes"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "When TLSConfigFor builds a TLS configuration, it sets TLS 1.2 as the minimum."
  sources:
    - url: "https://github.com/kubernetes/client-go"
      title: "kubernetes/client-go repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Go client for Kubernetes."
    - url: "https://raw.githubusercontent.com/kubernetes/client-go/v0.38.0/transport/transport.go"
      title: "k8s.io/client-go v0.38.0 TLS configuration"
      published: null
      accessed: "2026-12-23"
      quote: "MinVersion:         tls.VersionTLS12,"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go crypto/tls and configured Kubernetes authentication."
  sources:
    - url: "https://github.com/kubernetes/client-go"
      title: "kubernetes/client-go repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Go client for Kubernetes."
summary: "Kubernetes client-go sets TLS 1.2 as the minimum in TLSConfigFor. The key exchange group and authentication algorithm remain unverified."
last_verified: "2026-12-23"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/kubernetes/client-go
    title: kubernetes/client-go repository description
    published: null
    accessed: '2026-12-03'
    quote: Go client for Kubernetes.
    id: key-exchange-1
  - url: https://github.com/kubernetes/client-go
    title: kubernetes/client-go repository description
    published: null
    accessed: '2026-12-03'
    quote: Go client for Kubernetes.
    id: signatures-1
  - url: https://raw.githubusercontent.com/kubernetes/client-go/v0.38.0/transport/transport.go
    title: k8s.io/client-go v0.38.0 TLS configuration
    published: null
    accessed: 2026-12-23
    quote: "MinVersion:         tls.VersionTLS12,"
    id: tls-config
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: The Kubernetes API client connects over HTTPS using a configuration built by TLSConfigFor.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: When TLSConfigFor builds a TLS configuration, it sets TLS 1.2 as the minimum.
        source_refs:
          - key-exchange-1
          - tls-config
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: go/github.com/go-logr/logr
    constraint: v1.4.4
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/google/gnostic-models
    constraint: v0.7.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/google/uuid
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/gorilla/websocket
    constraint: v1.5.4-0.20250319132907-e064f32e3674
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/munnerz/goautoneg
    constraint: v0.0.0-20191010083416-a7dc8b61c822
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/onsi/gomega
    constraint: v1.44.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/peterbourgon/diskv/v3
    constraint: v3.0.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/spf13/pflag
    constraint: v1.0.10
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/go.uber.org/goleak
    constraint: v1.3.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.63.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/golang.org/x/oauth2
    constraint: v0.37.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/golang.org/x/term
    constraint: v0.48.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/golang.org/x/time
    constraint: v0.16.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.12
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/gopkg.in/evanphx/json-patch.v4
    constraint: v4.13.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/api
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/apimachinery
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/klog/v2
    constraint: v2.140.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/ktesting
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/kube-openapi
    constraint: v0.0.0-20261014044854-ca3452a79603
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/streaming
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/utils
    constraint: v0.0.0-20260626114624-be93311217bd
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/sigs.k8s.io/json
    constraint: v0.0.0-20250730193827-2d320260d730
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/sigs.k8s.io/randfill
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/sigs.k8s.io/structured-merge-diff/v7
    constraint: v7.0.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/sigs.k8s.io/yaml
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
---

Kubernetes client-go sets TLS 1.2 as the minimum in TLSConfigFor. The key exchange group and authentication algorithm remain unverified.

[k8s.io/client-go v0.38.0 TLS configuration](https://raw.githubusercontent.com/kubernetes/client-go/v0.38.0/transport/transport.go) · When TLSConfigFor builds a TLS configuration, it sets TLS 1.2 as the minimum. The Go runtime, connection settings and peer determine which algorithms a TLS connection uses.

[Go 1.26](https://go.dev/doc/go1.26) enables SecP256r1MLKEM768 and SecP384r1MLKEM1024 by default. The [Go 1.27 release notes](https://go.dev/doc/go1.27), accessed 2026-12-15, say “crypto/tls now supports ML-DSA signatures in TLS 1.3”.

The [Kubernetes 1.38 release notes](https://raw.githubusercontent.com/kubernetes/kubernetes/v1.38.0/CHANGELOG/CHANGELOG-1.38.md), accessed 2026-12-23, say “Client-go: add support for ML-DSA keys from the crypto/mldsa package of Go 1.27”. The [v0.38.0 key utilities](https://raw.githubusercontent.com/kubernetes/client-go/v0.38.0/util/keyutil/key.go) read ML-DSA public and private keys. The TLS signature still depends on the configured certificates and peer.
