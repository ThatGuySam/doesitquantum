---
schema_version: 3
description: "Implements: https://github.com/kubernetes/design-proposals-archive/blob/main/api-machinery/thirdpartyresources.md."
description_source: https://pkg.go.dev/k8s.io/apiextensions-apiserver
latest_known_version: v0.37.4
latest_known_version_source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares go.etcd.io/etcd/client/v3, a networking dependency that can perform requests when used.
aliases: []
registry: go/k8s.io/apiextensions-apiserver
id: k8s.io/apiextensions-apiserver
name: k8s.io/apiextensions-apiserver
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
summary: The manifest declares go.etcd.io/etcd/client/v3, a networking dependency that can perform requests when used.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/kubernetes/apiextensions-apiserver
dependencies:
  - target: go/github.com/emicklei/go-restful/v3
    constraint: v3.13.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/fxamacker/cbor/v2
    constraint: v2.9.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/google/cel-go
    constraint: v0.29.2
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/google/gnostic-models
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/google/uuid
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/spf13/cobra
    constraint: v1.10.2
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/spf13/pflag
    constraint: v1.0.10
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.11.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/go.etcd.io/etcd/client/pkg/v3
    constraint: v3.7.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/go.etcd.io/etcd/client/v3
    constraint: v3.7.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel
    constraint: v1.44.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/trace
    constraint: v1.44.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/go.yaml.in/yaml/v2
    constraint: v2.4.4
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/golang.org/x/sync
    constraint: v0.24.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/golang.org/x/text
    constraint: v0.43.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.12-0.20260120151049-f2248ac996af
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/gopkg.in/evanphx/json-patch.v4
    constraint: v4.13.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/k8s.io/api
    constraint: v0.37.4
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/k8s.io/apimachinery
    constraint: v0.37.4
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/k8s.io/apiserver
    constraint: v0.37.4
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/k8s.io/client-go
    constraint: v0.37.4
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/k8s.io/code-generator
    constraint: v0.37.4
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/k8s.io/component-base
    constraint: v0.37.4
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/k8s.io/klog/v2
    constraint: v2.140.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/k8s.io/kube-openapi
    constraint: v0.0.0-20260721132016-d427ff9ee9ad
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/k8s.io/utils
    constraint: v0.0.0-20260626114624-be93311217bd
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/sigs.k8s.io/json
    constraint: v0.0.0-20250730193827-2d320260d730
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/sigs.k8s.io/randfill
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/sigs.k8s.io/structured-merge-diff/v6
    constraint: v6.4.2
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
  - target: go/sigs.k8s.io/yaml
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiextensions-apiserver/@v/v0.37.4.mod
    basis: declared
---

The manifest declares go.etcd.io/etcd/client/v3, a networking dependency that can perform requests when used.
