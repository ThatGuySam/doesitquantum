---
schema_version: 3
description: Package clientgo is the official Go client for the Kubernetes API.
description_source: https://pkg.go.dev/k8s.io/client-go
latest_known_version: v0.37.3
latest_known_version_source: https://proxy.golang.org/k8s.io/client-go/@latest
latest_known_version_checked: 2026-12-04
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
  note: "Inherits from Go net/http and crypto/tls."
  sources:
    - url: "https://github.com/kubernetes/client-go"
      title: "kubernetes/client-go repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Go client for Kubernetes."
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
summary: "Check Go net/http and crypto/tls for the effective algorithms."
last_verified: "2026-12-03"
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
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: Check Go net/http and crypto/tls for the effective algorithms.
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
        note: Inherits from Go net/http and crypto/tls.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check Go net/http and crypto/tls for the effective algorithms.
