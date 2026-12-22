---
schema_version: 3
description: Package apiserver provides the machinery for building Kubernetes-style API servers.
description_source: https://pkg.go.dev/k8s.io/apiserver
latest_known_version: v0.38.0
latest_known_version_source: https://proxy.golang.org/k8s.io/apiserver/@latest
latest_known_version_checked: 2026-12-17
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares github.com/gorilla/websocket, a networking dependency that can perform requests when used.
aliases: []
registry: go/k8s.io/apiserver
id: k8s.io/apiserver
name: k8s.io/apiserver
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: "The API server copies configured curve preferences into its Go TLS configuration when the list is nonempty."
  sources:
    - url: https://raw.githubusercontent.com/kubernetes/apiserver/v0.38.0/pkg/server/secure_serving.go
      title: Kubernetes API server v0.38.0 secure serving
      published: null
      accessed: 2026-12-22
      quote: "tlsConfig.CurvePreferences = s.CurvePreferences"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The API server copies configured curve preferences into its Go TLS configuration when the list is nonempty.
last_verified: 2026-12-22
confidence: primary
upstream_url: https://github.com/kubernetes/apiserver
dependencies:
  - target: go/cel.dev/cel-go
    constraint: v0.33.4
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/blang/semver/v4
    constraint: v4.0.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/coreos/go-oidc/v3
    constraint: v3.22.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/coreos/go-systemd/v22
    constraint: v22.7.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/emicklei/go-restful/v3
    constraint: v3.14.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/fsnotify/fsnotify
    constraint: v1.9.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/go-jose/go-jose/v4
    constraint: v4.1.9
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/go-logr/logr
    constraint: v1.4.4
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/go-openapi/jsonreference
    constraint: v1.0.2
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/google/gnostic-models
    constraint: v0.7.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/google/uuid
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/gorilla/websocket
    constraint: v1.5.4-0.20250319132907-e064f32e3674
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/grpc-ecosystem/go-grpc-middleware/providers/prometheus
    constraint: v1.1.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/munnerz/goautoneg
    constraint: v0.0.0-20191010083416-a7dc8b61c822
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/mxk/go-flowrate
    constraint: v0.0.0-20140419014527-cca7078d478f
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/spf13/pflag
    constraint: v1.0.10
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/go.etcd.io/etcd/api/v3
    constraint: v3.7.3
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/go.etcd.io/etcd/client/pkg/v3
    constraint: v3.7.3
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/go.etcd.io/etcd/client/v3
    constraint: v3.7.3
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/go.etcd.io/etcd/server/v3
    constraint: v3.7.3
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/contrib/instrumentation/google.golang.org/grpc/otelgrpc
    constraint: v0.73.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp
    constraint: v0.73.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/metric
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/sdk
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/trace
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/go.uber.org/goleak
    constraint: v1.3.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/go.uber.org/zap
    constraint: v1.27.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/golang.org/x/crypto
    constraint: v0.59.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.63.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/golang.org/x/sync
    constraint: v0.25.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.50.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/golang.org/x/text
    constraint: v0.44.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/golang.org/x/time
    constraint: v0.16.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/google.golang.org/genproto/googleapis/api
    constraint: v0.0.0-20261202194610-22e8acf14972
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/google.golang.org/grpc
    constraint: v1.85.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.12
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/gopkg.in/evanphx/json-patch.v4
    constraint: v4.13.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/gopkg.in/natefinch/lumberjack.v2
    constraint: v2.2.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/api
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/apimachinery
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/client-go
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/component-base
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/klog/v2
    constraint: v2.140.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/kms
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/kube-openapi
    constraint: v0.0.0-20261014044854-ca3452a79603
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/streaming
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/utils
    constraint: v0.0.0-20260626114624-be93311217bd
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/sigs.k8s.io/apiserver-network-proxy/konnectivity-client
    constraint: v0.37.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/sigs.k8s.io/json
    constraint: v0.0.0-20250730193827-2d320260d730
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/sigs.k8s.io/randfill
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/sigs.k8s.io/structured-merge-diff/v7
    constraint: v7.0.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
  - target: go/sigs.k8s.io/yaml
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/apiserver/@v/v0.38.0.mod
    basis: declared
---

The API server copies configured curve preferences into its Go TLS configuration when the list is nonempty.
