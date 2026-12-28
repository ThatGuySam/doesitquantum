---
schema_version: 3
description: This module provides Go packages used by the kubectl command-line client for Kubernetes.
description_source: https://raw.githubusercontent.com/kubernetes/kubectl/v0.38.0/README.md
latest_known_version: v0.38.0
latest_known_version_source: https://proxy.golang.org/k8s.io/kubectl/@latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-28
applicability:
  value: applicable
  reason_code: direct
  reason: The API proxy listens for requests and forwards them to a Kubernetes API server through client-go.
aliases: []
registry: go/k8s.io/kubectl
id: k8s.io/kubectl
name: k8s.io/kubectl
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The proxy builds its upstream transport using client-go and the supplied cluster configuration.
  sources:
    - url: https://raw.githubusercontent.com/kubernetes/kubectl/v0.38.0/pkg/proxy/proxy_server.go
      title: kubectl v0.38.0 API proxy transport
      published: null
      accessed: 2026-12-28
      quote: transport, err := rest.TransportFor(cfg)
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The API server’s certificate chain and client authentication settings vary by cluster.
  sources:
    - url: https://raw.githubusercontent.com/kubernetes/kubectl/v0.38.0/pkg/proxy/proxy_server.go
      title: kubectl v0.38.0 API proxy transport
      published: null
      accessed: 2026-12-28
      quote: transport, err := rest.TransportFor(cfg)
summary: The kubectl API proxy uses client-go for its upstream connection. Key exchange and certificate signatures remain unknown.
last_verified: 2026-12-28
confidence: unverified
upstream_url: https://github.com/kubernetes/kubectl
dependencies:
  - target: go/github.com/MakeNowJust/heredoc
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/chai2010/gettext-go
    constraint: v1.0.3
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/distribution/reference
    constraint: v0.6.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/exponent-io/jsonpath
    constraint: v0.0.0-20210407135951-1de76d718b3f
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/fatih/camelcase
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/go-openapi/jsonreference
    constraint: v1.0.2
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/google/gnostic-models
    constraint: v0.7.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
    phase: build
  - target: go/github.com/jonboulle/clockwork
    constraint: v0.5.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/liggitt/tabwriter
    constraint: v0.0.0-20181228230101-89fcab3d43de
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/lithammer/dedent
    constraint: v1.1.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/mitchellh/go-wordwrap
    constraint: v1.0.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/moby/term
    constraint: v0.5.2
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/onsi/ginkgo/v2
    constraint: v2.33.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
    phase: build
  - target: go/github.com/onsi/gomega
    constraint: v1.44.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
    phase: build
  - target: go/github.com/russross/blackfriday/v2
    constraint: v2.1.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/spf13/cobra
    constraint: v1.10.2
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/spf13/pflag
    constraint: v1.0.10
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/go.yaml.in/yaml/v2
    constraint: v2.4.4
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
    phase: build
  - target: go/golang.org/x/sys
    constraint: v0.50.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/golang.org/x/text
    constraint: v0.44.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/gopkg.in/evanphx/json-patch.v4
    constraint: v4.13.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/api
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/apimachinery
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/cli-runtime
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/client-go
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/component-base
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/component-helpers
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/klog/v2
    constraint: v2.140.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/kube-openapi
    constraint: v0.0.0-20261014044854-ca3452a79603
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/metrics
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/streaming
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/utils
    constraint: v0.0.0-20260626114624-be93311217bd
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/sigs.k8s.io/json
    constraint: v0.0.0-20250730193827-2d320260d730
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
    phase: build
  - target: go/sigs.k8s.io/kustomize/kustomize/v5
    constraint: v5.8.3
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/sigs.k8s.io/kustomize/kyaml
    constraint: v0.21.3
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/sigs.k8s.io/randfill
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/sigs.k8s.io/structured-merge-diff/v7
    constraint: v7.0.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
  - target: go/sigs.k8s.io/yaml
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/kubectl/@v/v0.38.0.mod
    basis: declared
---

The kubectl API proxy uses client-go for its upstream connection. Key exchange and certificate signatures remain unknown.

The [proxy implementation](https://raw.githubusercontent.com/kubernetes/kubectl/v0.38.0/pkg/proxy/proxy_server.go) uses the cluster configuration to construct its transport. This review covers the Go module and makes no claim about a particular kubectl binary or cluster.
