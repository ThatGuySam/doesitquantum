---
schema_version: 3
description: It defines easy helpers for the common use cases when building CRDs, built on top of customizable layers of abstraction.
description_source: https://pkg.go.dev/sigs.k8s.io/controller-runtime
latest_known_version: v0.25.3
latest_known_version_source: https://proxy.golang.org/sigs.k8s.io/controller-runtime/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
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
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from client-go and Go crypto/tls."
  sources:
    - url: "https://github.com/kubernetes-sigs/controller-runtime"
      title: "kubernetes-sigs/controller-runtime repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Repo for the controller-runtime subproject of kubebuilder (sig-apimachinery)"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from client-go and Go crypto/tls."
  sources:
    - url: "https://github.com/kubernetes-sigs/controller-runtime"
      title: "kubernetes-sigs/controller-runtime repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Repo for the controller-runtime subproject of kubebuilder (sig-apimachinery)"
summary: "Check client-go and Go crypto/tls for the effective algorithms."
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
    applies_when: Check client-go and Go crypto/tls for the effective algorithms.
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
        status: unknown
        note: Inherits from client-go and Go crypto/tls.
        source_refs:
          - key-exchange-1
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
---

Check client-go and Go crypto/tls for the effective algorithms.
