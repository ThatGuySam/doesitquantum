---
schema_version: 3
description: This Go module defines the data types used by the Kubernetes API.
description_source: https://github.com/kubernetes/api
latest_known_version: v0.38.0
latest_known_version_source: https://proxy.golang.org/k8s.io/api/@latest
latest_known_version_checked: 2026-12-17
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases: []
registry: go/k8s.io/api
dependencies:
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/api/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/apimachinery
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/api/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/klog/v2
    constraint: v2.140.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/api/@v/v0.38.0.mod
    basis: declared
id: "k8s.io/api"
name: "k8s.io/api"
kind: "package"
ecosystem: "go"
vendor: "kubernetes"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/kubernetes/api"
      title: "kubernetes/api repository description"
      published: null
      accessed: "2026-12-03"
      quote: "The canonical location of the Kubernetes API definition."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/kubernetes/api"
      title: "kubernetes/api repository description"
      published: null
      accessed: "2026-12-03"
      quote: "The canonical location of the Kubernetes API definition."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
