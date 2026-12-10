---
schema_version: 3
description: Golang code-generators used to implement Kubernetes-style API types.
description_source: https://pkg.go.dev/k8s.io/code-generator
latest_known_version: v0.37.4
latest_known_version_source: https://proxy.golang.org/k8s.io/code-generator/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: During code generation, kube_codegen invokes go install, which can fetch generator modules and dependencies.
  phase: build
aliases: []
registry: go/k8s.io/code-generator
id: k8s.io/code-generator
name: k8s.io/code-generator
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The helper runs Go to install named generators. Network use depends on module availability, the configured proxy and cache.
  sources:
    - url: https://raw.githubusercontent.com/kubernetes/code-generator/v0.37.4/kube_codegen.sh
      title: k8s.io/code-generator v0.37.4 network behavior
      accessed: 2026-12-10
      published: null
      quote: GO111MODULE=on go install $(printf "k8s.io/code-generator/cmd/%s " "${BINS[@]}")
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Public-key authentication for this path has not been assessed.
  sources: []
summary: During code generation, kube_codegen invokes go install, which can fetch generator modules and dependencies.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/kubernetes/code-generator
dependencies:
  - target: go/github.com/gogo/protobuf
    constraint: v1.3.2
    usage: runtime
    source: https://proxy.golang.org/k8s.io/code-generator/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/google/gnostic-models
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/code-generator/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/code-generator/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/spf13/pflag
    constraint: v1.0.10
    usage: runtime
    source: https://proxy.golang.org/k8s.io/code-generator/@v/v0.37.4.mod
    basis: declared
  - target: go/go.yaml.in/yaml/v2
    constraint: v2.4.4
    usage: runtime
    source: https://proxy.golang.org/k8s.io/code-generator/@v/v0.37.4.mod
    basis: declared
  - target: go/golang.org/x/text
    constraint: v0.43.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/code-generator/@v/v0.37.4.mod
    basis: declared
  - target: go/k8s.io/apimachinery
    constraint: v0.37.4
    usage: runtime
    source: https://proxy.golang.org/k8s.io/code-generator/@v/v0.37.4.mod
    basis: declared
  - target: go/k8s.io/gengo/v2
    constraint: v2.0.0-20260408192533-25e2208e0dc3
    usage: runtime
    source: https://proxy.golang.org/k8s.io/code-generator/@v/v0.37.4.mod
    basis: declared
  - target: go/k8s.io/klog/v2
    constraint: v2.140.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/code-generator/@v/v0.37.4.mod
    basis: declared
  - target: go/k8s.io/kube-openapi
    constraint: v0.0.0-20260721132016-d427ff9ee9ad
    usage: runtime
    source: https://proxy.golang.org/k8s.io/code-generator/@v/v0.37.4.mod
    basis: declared
  - target: go/k8s.io/utils
    constraint: v0.0.0-20260626114624-be93311217bd
    usage: runtime
    source: https://proxy.golang.org/k8s.io/code-generator/@v/v0.37.4.mod
    basis: declared
  - target: go/sigs.k8s.io/randfill
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/code-generator/@v/v0.37.4.mod
    basis: declared
  - target: go/sigs.k8s.io/yaml
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/code-generator/@v/v0.37.4.mod
    basis: declared
---

During code generation, kube_codegen invokes go install, which can fetch generator modules and dependencies.

The helper runs Go to install named generators. Network use depends on module availability, the configured proxy and cache.
