---
schema_version: 3
description: This Go module provides common infrastructure for implementing Kubernetes APIs.
description_source: https://github.com/kubernetes/apimachinery
latest_known_version: v0.38.0
latest_known_version_source: https://proxy.golang.org/k8s.io/apimachinery/@latest
latest_known_version_checked: 2026-12-17
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases: []
registry: go/k8s.io/apimachinery
dependencies:
  - target: go/github.com/fxamacker/cbor/v2
    constraint: v2.9.4
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apimachinery/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/google/gnostic-models
    constraint: v0.7.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apimachinery/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apimachinery/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/google/uuid
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apimachinery/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/mxk/go-flowrate
    constraint: v0.0.0-20140419014527-cca7078d478f
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apimachinery/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/pmezard/go-difflib
    constraint: v1.0.1-0.20181226105442-5d4384ee4fb2
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apimachinery/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/spf13/pflag
    constraint: v1.0.10
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apimachinery/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apimachinery/@v/v0.38.0.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.63.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apimachinery/@v/v0.38.0.mod
    basis: declared
  - target: go/golang.org/x/time
    constraint: v0.16.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apimachinery/@v/v0.38.0.mod
    basis: declared
  - target: go/gopkg.in/evanphx/json-patch.v4
    constraint: v4.13.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apimachinery/@v/v0.38.0.mod
    basis: declared
  - target: go/gopkg.in/inf.v0
    constraint: v0.9.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apimachinery/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/klog/v2
    constraint: v2.140.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apimachinery/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/ktesting
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apimachinery/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/kube-openapi
    constraint: v0.0.0-20261014044854-ca3452a79603
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apimachinery/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/streaming
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apimachinery/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/utils
    constraint: v0.0.0-20260626114624-be93311217bd
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apimachinery/@v/v0.38.0.mod
    basis: declared
  - target: go/sigs.k8s.io/json
    constraint: v0.0.0-20250730193827-2d320260d730
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apimachinery/@v/v0.38.0.mod
    basis: declared
  - target: go/sigs.k8s.io/randfill
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apimachinery/@v/v0.38.0.mod
    basis: declared
  - target: go/sigs.k8s.io/structured-merge-diff/v7
    constraint: v7.0.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apimachinery/@v/v0.38.0.mod
    basis: declared
  - target: go/sigs.k8s.io/yaml
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apimachinery/@v/v0.38.0.mod
    basis: declared
id: "k8s.io/apimachinery"
name: "k8s.io/apimachinery"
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
    - url: "https://github.com/kubernetes/apimachinery/blob/398326f9ce6a1007d932b935b675435d6f5e1ad2/README.md"
      title: "kubernetes/apimachinery README.md"
      published: null
      accessed: "2026-12-03"
      quote: "Scheme, typing, encoding, decoding, and conversion packages for Kubernetes and Kubernetes-like API objects."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/kubernetes/apimachinery/blob/398326f9ce6a1007d932b935b675435d6f5e1ad2/README.md"
      title: "kubernetes/apimachinery README.md"
      published: null
      accessed: "2026-12-03"
      quote: "Scheme, typing, encoding, decoding, and conversion packages for Kubernetes and Kubernetes-like API objects."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
