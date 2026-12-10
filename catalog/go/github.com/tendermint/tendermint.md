---
schema_version: 3
description: Byzantine-Fault Tolerant State Machines. Or Blockchain , for short.
description_source: https://pkg.go.dev/github.com/tendermint/tendermint
latest_known_version: v0.35.9
latest_known_version_source: https://proxy.golang.org/github.com/tendermint/tendermint/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares github.com/gorilla/websocket, a networking dependency that can perform requests when used.
aliases: []
registry: go/github.com/tendermint/tendermint
id: github.com/tendermint/tendermint
name: github.com/tendermint/tendermint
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
summary: The manifest declares github.com/gorilla/websocket, a networking dependency that can perform requests when used.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/tendermint/tendermint
dependencies:
  - target: go/github.com/BurntSushi/toml
    constraint: v1.1.0
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/Workiva/go-datastructures
    constraint: v1.0.53
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/adlio/schema
    constraint: v1.3.3
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/btcsuite/btcd
    constraint: v0.22.1
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/btcsuite/btcutil
    constraint: v1.0.3-0.20201208143702-a53e38424cce
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/bufbuild/buf
    constraint: v1.3.1
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/creachadair/atomicfile
    constraint: v0.2.6
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/creachadair/taskgroup
    constraint: v0.3.2
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/creachadair/tomledit
    constraint: v0.0.22
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/fortytw2/leaktest
    constraint: v1.3.0
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/go-kit/kit
    constraint: v0.12.0
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/gogo/protobuf
    constraint: v1.3.2
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/golang/protobuf
    constraint: v1.5.2
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/golangci/golangci-lint
    constraint: v1.47.0
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.5.8
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/google/orderedcode
    constraint: v0.0.1
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/google/uuid
    constraint: v1.3.0
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/gorilla/websocket
    constraint: v1.5.0
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/grpc-ecosystem/go-grpc-middleware
    constraint: v1.3.0
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/grpc-ecosystem/go-grpc-prometheus
    constraint: v1.2.0
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/lib/pq
    constraint: v1.10.6
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/libp2p/go-buffer-pool
    constraint: v0.1.0
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/minio/highwayhash
    constraint: v1.0.2
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/mroth/weightedrand
    constraint: v0.4.1
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/oasisprotocol/curve25519-voi
    constraint: v0.0.0-20210609091139-0a56a4bca00b
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/ory/dockertest
    constraint: v3.3.5+incompatible
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/prometheus/client_golang
    constraint: v1.12.2
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/rcrowley/go-metrics
    constraint: v0.0.0-20200313005456-10cdbea86bc0
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/rs/cors
    constraint: v1.8.2
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/rs/zerolog
    constraint: v1.27.0
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/sasha-s/go-deadlock
    constraint: v0.2.1-0.20190427202633-1595213edefa
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/snikch/goodman
    constraint: v0.0.0-20171125024755-10e37e294daa
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/spf13/cobra
    constraint: v1.5.0
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/spf13/viper
    constraint: v1.12.0
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.8.0
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/syndtr/goleveldb
    constraint: v1.0.1-0.20200815110645-5c35d600f0ca
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/tendermint/tm-db
    constraint: v0.6.6
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/github.com/vektra/mockery/v2
    constraint: v2.14.0
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/golang.org/x/crypto
    constraint: v0.0.0-20220525230936-793ad666bf5e
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.0.0-20220617184016-355a448f1bc9
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/golang.org/x/sync
    constraint: v0.0.0-20220601150217-0de741cfad7f
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/google.golang.org/grpc
    constraint: v1.47.0
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
  - target: go/pgregory.net/rapid
    constraint: v0.4.8
    usage: runtime
    source: https://proxy.golang.org/github.com/tendermint/tendermint/@v/v0.35.9.mod
    basis: declared
---

The manifest declares github.com/gorilla/websocket, a networking dependency that can perform requests when used.
