---
schema_version: 3
description: "Go kit provides tools for building microservices and other Go applications."
description_source: https://raw.githubusercontent.com/go-kit/kit/v0.13.0/README.md
latest_known_version: v0.13.0
latest_known_version_source: https://proxy.golang.org/github.com/go-kit/kit/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares github.com/aws/aws-sdk-go, a networking dependency that can perform requests when used.
aliases: []
registry: go/github.com/go-kit/kit
id: github.com/go-kit/kit
name: github.com/go-kit/kit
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
summary: The manifest declares github.com/aws/aws-sdk-go, a networking dependency that can perform requests when used.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/go-kit/kit
dependencies:
  - target: go/github.com/VividCortex/gohistogram
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/github.com/afex/hystrix-go
    constraint: v0.0.0-20180502004556-fa1af6a1f4f5
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/github.com/aws/aws-sdk-go
    constraint: v1.40.45
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/github.com/aws/aws-sdk-go-v2
    constraint: v1.9.1
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/github.com/aws/aws-sdk-go-v2/service/cloudwatch
    constraint: v1.8.1
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/github.com/casbin/casbin/v2
    constraint: v2.37.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/github.com/go-kit/log
    constraint: v0.2.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/github.com/go-zookeeper/zk
    constraint: v1.0.2
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/github.com/golang-jwt/jwt/v4
    constraint: v4.0.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/github.com/hashicorp/consul/api
    constraint: v1.14.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/github.com/hudl/fargo
    constraint: v1.4.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/github.com/influxdata/influxdb1-client
    constraint: v0.0.0-20200827194710-b269163b24ab
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/github.com/nats-io/nats-server/v2
    constraint: v2.8.4
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/github.com/nats-io/nats.go
    constraint: v1.15.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/github.com/opentracing/opentracing-go
    constraint: v1.2.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/github.com/openzipkin/zipkin-go
    constraint: v0.2.5
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/github.com/performancecopilot/speed/v4
    constraint: v4.0.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/github.com/prometheus/client_golang
    constraint: v1.11.1
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/github.com/rabbitmq/amqp091-go
    constraint: v1.2.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/github.com/sirupsen/logrus
    constraint: v1.8.1
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/github.com/sony/gobreaker
    constraint: v0.4.1
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/github.com/streadway/handy
    constraint: v0.0.0-20200128134331-0f66f006fb2e
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/go.etcd.io/etcd/client/pkg/v3
    constraint: v3.5.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/go.etcd.io/etcd/client/v2
    constraint: v2.305.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/go.etcd.io/etcd/client/v3
    constraint: v3.5.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/go.opencensus.io
    constraint: v0.23.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/go.uber.org/zap
    constraint: v1.19.1
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/golang.org/x/sync
    constraint: v0.0.0-20210220032951-036812b2e83c
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/golang.org/x/time
    constraint: v0.0.0-20211116232009-f0f3c7e86c11
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/google.golang.org/grpc
    constraint: v1.40.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.27.1
    usage: runtime
    source: https://proxy.golang.org/github.com/go-kit/kit/@v/v0.13.0.mod
    basis: declared
---

The manifest declares github.com/aws/aws-sdk-go, a networking dependency that can perform requests when used.
