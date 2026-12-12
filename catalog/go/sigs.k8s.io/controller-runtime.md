---
schema_version: 3
description: It defines easy helpers for the common use cases when building CRDs, built on top of customizable layers of abstraction.
description_source: https://pkg.go.dev/sigs.k8s.io/controller-runtime
latest_known_version: v0.25.3
latest_known_version_source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/sigs.k8s.io/controller-runtime
id: "sigs.k8s.io/controller-runtime"
name: "sigs.k8s.io/controller-runtime"
kind: "package"
ecosystem: "go"
vendor: "kubernetes-sigs"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: pq-default
  since_version: null
  algorithm: X25519MLKEM768
  note: v0.25.3 requires Go 1.26. Its stock Kubernetes API client uses client-go and Go TLS. It offers X25519MLKEM768 over HTTPS with default group settings and can negotiate it with a compatible API server.
  sources:
    - id: search-20261210-key-exchange-1
      url: https://raw.githubusercontent.com/kubernetes-sigs/controller-runtime/v0.25.3/pkg/client/client.go
      title: raw.githubusercontent.com · client/client.go
      published: null
      accessed: 2026-12-11
      quote: options.HTTPClient, err = rest.HTTPClientFor(config)
    - id: search-20261210-key-exchange-2
      url: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
      title: proxy.golang.org · @v/v0.25.3.mod
      published: null
      accessed: 2026-12-11
      quote: go 1.26.0
    - id: search-20261210-key-exchange-3
      url: https://raw.githubusercontent.com/kubernetes/client-go/v0.37.0/transport/transport.go
      title: raw.githubusercontent.com · transport/transport.go
      published: null
      accessed: 2026-12-11
      quote: TLSConfigFor returns a tls.Config
    - id: search-20261210-key-exchange-4
      url: https://go.dev/doc/go1.24
      title: go.dev · doc/go1.24
      published: null
      accessed: 2026-12-11
      quote: X25519MLKEM768 key exchange mechanism is now supported and is enabled by default
signatures:
  status: pq-opt-in
  since_version: null
  algorithm: ML-DSA
  note: For the stock Kubernetes API HTTPS path, build with Go 1.27 or newer and configure an API server with an ML-DSA TLS 1.3 certificate and matching trust roots. The module can also run on Go 1.26, and the API server supplies its own credentials.
  sources:
    - id: search-20261210-signatures-1
      url: https://raw.githubusercontent.com/kubernetes-sigs/controller-runtime/v0.25.3/pkg/client/client.go
      title: raw.githubusercontent.com · client/client.go
      published: null
      accessed: 2026-12-11
      quote: options.HTTPClient, err = rest.HTTPClientFor(config)
    - id: search-20261210-signatures-2
      url: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
      title: proxy.golang.org · @v/v0.25.3.mod
      published: null
      accessed: 2026-12-11
      quote: go 1.26.0
    - id: search-20261210-signatures-3
      url: https://go.dev/doc/go1.27
      title: go.dev · doc/go1.27
      published: null
      accessed: 2026-12-11
      quote: crypto/tls now supports ML-DSA signatures in TLS 1.3
  requires:
    - private-pki
    - client-upgrade-config
summary: controller-runtime v0.25.3 offers hybrid TLS to compatible Kubernetes API servers by default. ML-DSA needs Go 1.27+ and compatible server credentials.
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/kubernetes-sigs/controller-runtime
    title: kubernetes-sigs/controller-runtime repository description
    published: null
    accessed: '2026-12-03'
    quote: Repo for the controller-runtime subproject of kubebuilder (sig-apimachinery)
    id: key-exchange-1
  - url: https://github.com/kubernetes-sigs/controller-runtime
    title: kubernetes-sigs/controller-runtime repository description
    published: null
    accessed: '2026-12-03'
    quote: Repo for the controller-runtime subproject of kubebuilder (sig-apimachinery)
    id: signatures-1
  - id: registry-1
    url: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    title: sigs.k8s.io/controller-runtime v0.25.3 registry dependency declaration
    quote: k8s.io/client-go v0.37.0
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: Controller Kubernetes API client TLS
    operation: tls
    plane: data
    applies_when: controller-runtime v0.25.3 offers hybrid TLS to compatible Kubernetes API servers by default. ML-DSA needs Go 1.27+ and compatible server credentials.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: v0.25.3 requires Go 1.26. Its stock Kubernetes API client uses client-go and Go TLS. It offers X25519MLKEM768 over HTTPS with default group settings and can negotiate it with a compatible API server.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - search-20261210-key-exchange-1
          - search-20261210-key-exchange-2
          - search-20261210-key-exchange-3
          - search-20261210-key-exchange-4
      - role: client
        capability: signatures
        status: pq-opt-in
        note: For the stock Kubernetes API HTTPS path, build with Go 1.27 or newer and configure an API server with an ML-DSA TLS 1.3 certificate and matching trust roots. The module can also run on Go 1.26, and the API server supplies its own credentials.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - search-20261210-signatures-1
          - search-20261210-signatures-2
          - search-20261210-signatures-3
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: client-go
        target: go/k8s.io/client-go
        version_constraint: v0.37.0
        applies_when: Check client-go and Go crypto/tls for the effective algorithms.
        feature: Kubernetes client API transport
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The v0.25.3 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: go/github.com/evanphx/json-patch/v5
    constraint: v5.9.11
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/github.com/fsnotify/fsnotify
    constraint: v1.9.0
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/github.com/go-logr/logr
    constraint: v1.4.3
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/github.com/go-logr/zapr
    constraint: v1.3.0
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/github.com/google/gofuzz
    constraint: v1.2.0
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/github.com/onsi/ginkgo/v2
    constraint: v2.27.4
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/github.com/onsi/gomega
    constraint: v1.39.0
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/github.com/prometheus/client_golang
    constraint: v1.24.0
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/github.com/prometheus/client_model
    constraint: v0.6.2
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/go.uber.org/goleak
    constraint: v1.3.0
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/go.uber.org/zap
    constraint: v1.27.1
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/golang.org/x/mod
    constraint: v0.37.0
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/golang.org/x/sync
    constraint: v0.22.0
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.47.0
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/gomodules.xyz/jsonpatch/v2
    constraint: v2.4.0
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/gopkg.in/evanphx/json-patch.v4
    constraint: v4.13.0
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/k8s.io/api
    constraint: v0.37.0
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/k8s.io/apiextensions-apiserver
    constraint: v0.37.0
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/k8s.io/apimachinery
    constraint: v0.37.0
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/k8s.io/apiserver
    constraint: v0.37.0
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/k8s.io/client-go
    constraint: v0.37.0
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/k8s.io/klog/v2
    constraint: v2.140.0
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/k8s.io/utils
    constraint: v0.0.0-20260626114624-be93311217bd
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/sigs.k8s.io/randfill
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/sigs.k8s.io/structured-merge-diff/v6
    constraint: v6.4.2
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
  - target: go/sigs.k8s.io/yaml
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@v/v0.25.3.mod
    basis: declared
---

controller-runtime v0.25.3 offers hybrid TLS to compatible Kubernetes API servers by default. ML-DSA needs Go 1.27+ and compatible server credentials.
