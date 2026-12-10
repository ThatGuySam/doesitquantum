---
schema_version: 3
description: Set of helpers for creating kubectl commands, as well as kubectl plugins.
description_source: https://pkg.go.dev/k8s.io/cli-runtime
latest_known_version: v0.37.4
latest_known_version_source: https://proxy.golang.org/k8s.io/cli-runtime/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: kubectl helpers that build client-go REST clients talking to the API server over TLS.
aliases: []
registry: go/k8s.io/cli-runtime
id: k8s.io/cli-runtime
name: k8s.io/cli-runtime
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
summary: kubectl helpers that build client-go REST clients talking to the API server over TLS.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/kubernetes/cli-runtime
dependencies:
  - target: go/github.com/google/gnostic-models
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/cli-runtime/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/cli-runtime/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/google/uuid
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/cli-runtime/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/liggitt/tabwriter
    constraint: v0.0.0-20181228230101-89fcab3d43de
    usage: runtime
    source: https://proxy.golang.org/k8s.io/cli-runtime/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/moby/term
    constraint: v0.5.2
    usage: runtime
    source: https://proxy.golang.org/k8s.io/cli-runtime/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/spf13/cobra
    constraint: v1.10.2
    usage: runtime
    source: https://proxy.golang.org/k8s.io/cli-runtime/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/spf13/pflag
    constraint: v1.0.10
    usage: runtime
    source: https://proxy.golang.org/k8s.io/cli-runtime/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.11.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/cli-runtime/@v/v0.37.4.mod
    basis: declared
  - target: go/go.yaml.in/yaml/v2
    constraint: v2.4.4
    usage: runtime
    source: https://proxy.golang.org/k8s.io/cli-runtime/@v/v0.37.4.mod
    basis: declared
  - target: go/golang.org/x/sync
    constraint: v0.24.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/cli-runtime/@v/v0.37.4.mod
    basis: declared
  - target: go/golang.org/x/text
    constraint: v0.43.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/cli-runtime/@v/v0.37.4.mod
    basis: declared
  - target: go/gopkg.in/evanphx/json-patch.v4
    constraint: v4.13.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/cli-runtime/@v/v0.37.4.mod
    basis: declared
  - target: go/k8s.io/api
    constraint: v0.37.4
    usage: runtime
    source: https://proxy.golang.org/k8s.io/cli-runtime/@v/v0.37.4.mod
    basis: declared
  - target: go/k8s.io/apimachinery
    constraint: v0.37.4
    usage: runtime
    source: https://proxy.golang.org/k8s.io/cli-runtime/@v/v0.37.4.mod
    basis: declared
  - target: go/k8s.io/client-go
    constraint: v0.37.4
    usage: runtime
    source: https://proxy.golang.org/k8s.io/cli-runtime/@v/v0.37.4.mod
    basis: declared
  - target: go/k8s.io/klog/v2
    constraint: v2.140.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/cli-runtime/@v/v0.37.4.mod
    basis: declared
  - target: go/k8s.io/kube-openapi
    constraint: v0.0.0-20260721132016-d427ff9ee9ad
    usage: runtime
    source: https://proxy.golang.org/k8s.io/cli-runtime/@v/v0.37.4.mod
    basis: declared
  - target: go/k8s.io/utils
    constraint: v0.0.0-20260626114624-be93311217bd
    usage: runtime
    source: https://proxy.golang.org/k8s.io/cli-runtime/@v/v0.37.4.mod
    basis: declared
  - target: go/sigs.k8s.io/kustomize/api
    constraint: v0.21.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/cli-runtime/@v/v0.37.4.mod
    basis: declared
  - target: go/sigs.k8s.io/kustomize/kyaml
    constraint: v0.21.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/cli-runtime/@v/v0.37.4.mod
    basis: declared
  - target: go/sigs.k8s.io/yaml
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/cli-runtime/@v/v0.37.4.mod
    basis: declared
---

kubectl helpers that build client-go REST clients talking to the API server over TLS.
