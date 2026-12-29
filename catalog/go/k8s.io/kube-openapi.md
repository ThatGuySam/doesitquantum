---
schema_version: 3
description: This repo is the home for Kubernetes OpenAPI discovery spec generation.
description_source: https://pkg.go.dev/k8s.io/kube-openapi
latest_known_version: v0.0.0-20261124193638-7c5f465a2be7
latest_known_version_source: https://proxy.golang.org/k8s.io/kube-openapi/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: OpenAPI spec generation and handlers; opens no connections.
aliases: []
registry: go/k8s.io/kube-openapi
id: k8s.io/kube-openapi
name: k8s.io/kube-openapi
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: OpenAPI spec generation and handlers; opens no connections.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/kubernetes/kube-openapi
dependencies:
  - target: go/github.com/emicklei/go-restful/v3
    constraint: v3.13.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kube-openapi/@v/v0.0.0-20261124193638-7c5f465a2be7.mod
    basis: declared
  - target: go/github.com/go-openapi/jsonreference
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kube-openapi/@v/v0.0.0-20261124193638-7c5f465a2be7.mod
    basis: declared
  - target: go/github.com/go-openapi/swag/conv
    constraint: v0.27.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kube-openapi/@v/v0.0.0-20261124193638-7c5f465a2be7.mod
    basis: declared
  - target: go/github.com/go-openapi/swag/jsonutils
    constraint: v0.27.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kube-openapi/@v/v0.0.0-20261124193638-7c5f465a2be7.mod
    basis: declared
  - target: go/github.com/google/gnostic-models
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kube-openapi/@v/v0.0.0-20261124193638-7c5f465a2be7.mod
    basis: declared
    relationship: context
    scope: The handlers parse OpenAPI v2 and v3 documents supplied as bytes. The conversion command reads standard input.
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kube-openapi/@v/v0.0.0-20261124193638-7c5f465a2be7.mod
    basis: declared
  - target: go/github.com/google/uuid
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kube-openapi/@v/v0.0.0-20261124193638-7c5f465a2be7.mod
    basis: declared
  - target: go/github.com/munnerz/goautoneg
    constraint: v0.0.0-20191010083416-a7dc8b61c822
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kube-openapi/@v/v0.0.0-20261124193638-7c5f465a2be7.mod
    basis: declared
  - target: go/github.com/spf13/pflag
    constraint: v1.0.10
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kube-openapi/@v/v0.0.0-20261124193638-7c5f465a2be7.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kube-openapi/@v/v0.0.0-20261124193638-7c5f465a2be7.mod
    basis: declared
  - target: go/go.yaml.in/yaml/v2
    constraint: v2.4.3
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kube-openapi/@v/v0.0.0-20261124193638-7c5f465a2be7.mod
    basis: declared
  - target: go/go.yaml.in/yaml/v3
    constraint: v3.0.5
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kube-openapi/@v/v0.0.0-20261124193638-7c5f465a2be7.mod
    basis: declared
  - target: go/golang.org/x/tools
    constraint: v0.42.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kube-openapi/@v/v0.0.0-20261124193638-7c5f465a2be7.mod
    basis: declared
    relationship: context
    scope: The generator tests load Go packages for test fixtures.
  - target: go/golang.org/x/tools/go/packages/packagestest
    constraint: v0.1.1-deprecated
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kube-openapi/@v/v0.0.0-20261124193638-7c5f465a2be7.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.35.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kube-openapi/@v/v0.0.0-20261124193638-7c5f465a2be7.mod
    basis: declared
  - target: go/k8s.io/gengo/v2
    constraint: v2.0.0-20250922181213-ec3ebc5fd46b
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kube-openapi/@v/v0.0.0-20261124193638-7c5f465a2be7.mod
    basis: declared
  - target: go/k8s.io/klog/v2
    constraint: v2.140.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kube-openapi/@v/v0.0.0-20261124193638-7c5f465a2be7.mod
    basis: declared
  - target: go/k8s.io/utils
    constraint: v0.0.0-20260210185600-b8788abfbbc2
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kube-openapi/@v/v0.0.0-20261124193638-7c5f465a2be7.mod
    basis: declared
  - target: go/sigs.k8s.io/json
    constraint: v0.0.0-20250730193827-2d320260d730
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kube-openapi/@v/v0.0.0-20261124193638-7c5f465a2be7.mod
    basis: declared
  - target: go/sigs.k8s.io/randfill
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kube-openapi/@v/v0.0.0-20261124193638-7c5f465a2be7.mod
    basis: declared
  - target: go/sigs.k8s.io/structured-merge-diff/v7
    constraint: v7.0.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kube-openapi/@v/v0.0.0-20261124193638-7c5f465a2be7.mod
    basis: declared
  - target: go/sigs.k8s.io/yaml
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kube-openapi/@v/v0.0.0-20261124193638-7c5f465a2be7.mod
    basis: declared
---

OpenAPI spec generation and handlers; opens no connections.
