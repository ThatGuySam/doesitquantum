---
schema_version: 3
description: "The Cosmos SDK provides Go modules for building application-specific blockchains."
description_source: https://raw.githubusercontent.com/cosmos/cosmos-sdk/v0.55.2/README.md
latest_known_version: v0.55.2
latest_known_version_source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares google.golang.org/grpc, a networking dependency that can perform requests when used.
aliases: []
registry: go/github.com/cosmos/cosmos-sdk
id: github.com/cosmos/cosmos-sdk
name: github.com/cosmos/cosmos-sdk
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
summary: The manifest declares google.golang.org/grpc, a networking dependency that can perform requests when used.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/cosmos/cosmos-sdk
dependencies:
  - target: go/cosmossdk.io/api
    constraint: v1.1.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/cosmossdk.io/collections
    constraint: v1.4.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/cosmossdk.io/core
    constraint: v1.1.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/cosmossdk.io/depinject
    constraint: v1.2.1
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/cosmossdk.io/errors
    constraint: v1.1.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/cosmossdk.io/log/v2
    constraint: v2.1.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/cosmossdk.io/math
    constraint: v1.5.3
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/99designs/keyring
    constraint: v1.2.1
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/RoaringBitmap/roaring/v2
    constraint: v2.24.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/bgentry/speakeasy
    constraint: v0.2.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/bits-and-blooms/bitset
    constraint: v1.24.5
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/chzyer/readline
    constraint: v1.5.1
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/cockroachdb/errors
    constraint: v1.13.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/cometbft/cometbft
    constraint: v0.40.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/cosmos/btcutil
    constraint: v1.0.5
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/cosmos/btree
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/cosmos/cosmos-db
    constraint: v1.1.3
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/cosmos/cosmos-proto
    constraint: v1.0.0-beta.5
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/cosmos/cosmos-sdk/store/v2
    constraint: v2.0.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/cosmos/go-bip39
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/cosmos/gogogateway
    constraint: v1.2.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/cosmos/gogoproto
    constraint: v1.7.2
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/cosmos/ledger-cosmos-go
    constraint: v1.0.1
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/decred/dcrd/dcrec/secp256k1/v4
    constraint: v4.4.1
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/golang/protobuf
    constraint: v1.5.4
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/google/gofuzz
    constraint: v1.2.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/gorilla/handlers
    constraint: v1.5.2
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/gorilla/mux
    constraint: v1.8.1
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/grpc-ecosystem/go-grpc-middleware
    constraint: v1.4.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/grpc-ecosystem/grpc-gateway
    constraint: v1.16.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/hashicorp/go-cleanhttp
    constraint: v0.5.2
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/hashicorp/go-getter
    constraint: v1.8.6
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/hashicorp/go-metrics
    constraint: v0.5.4
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/hashicorp/golang-lru
    constraint: v1.0.2
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/hdevalence/ed25519consensus
    constraint: v0.2.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/huandu/skiplist
    constraint: v1.2.1
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/iancoleman/strcase
    constraint: v0.3.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/improbable-eng/grpc-web
    constraint: v0.15.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/jhump/protoreflect
    constraint: v1.18.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/magiconair/properties
    constraint: v1.8.10
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/manifoldco/promptui
    constraint: v0.9.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/mattn/go-isatty
    constraint: v0.0.24
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/mdp/qrterminal/v3
    constraint: v3.2.1
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/pkg/errors
    constraint: v0.9.1
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/prometheus/client_golang
    constraint: v1.24.1
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/prometheus/common
    constraint: v0.72.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/rs/zerolog
    constraint: v1.35.1
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/shirou/gopsutil/v4
    constraint: v4.26.9
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/spf13/cast
    constraint: v1.10.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/spf13/cobra
    constraint: v1.10.2
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/spf13/pflag
    constraint: v1.0.10
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/spf13/viper
    constraint: v1.21.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/tendermint/go-amino
    constraint: v0.16.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/github.com/test-go/testify
    constraint: v1.1.4
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/go.opentelemetry.io/contrib/bridges/otelslog
    constraint: v0.21.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/go.opentelemetry.io/contrib/instrumentation/google.golang.org/grpc/otelgrpc
    constraint: v0.72.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/go.opentelemetry.io/contrib/instrumentation/host
    constraint: v0.72.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/go.opentelemetry.io/contrib/instrumentation/runtime
    constraint: v0.72.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/go.opentelemetry.io/contrib/otelconf
    constraint: v0.27.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/go.opentelemetry.io/contrib/propagators/b3
    constraint: v1.47.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/go.opentelemetry.io/contrib/propagators/jaeger
    constraint: v1.47.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel
    constraint: v1.47.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/log
    constraint: v1.47.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/metric
    constraint: v1.47.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/trace
    constraint: v1.47.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/go.uber.org/mock
    constraint: v0.6.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/go.yaml.in/yaml/v3
    constraint: v3.0.5
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/golang.org/x/crypto
    constraint: v0.59.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/golang.org/x/crypto/openpgp
    constraint: v0.1.0-deprecated
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/golang.org/x/sync
    constraint: v0.25.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/google.golang.org/genproto/googleapis/api
    constraint: v0.0.0-20260928230214-8a89bd6388cc
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/google.golang.org/grpc
    constraint: v1.84.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.12
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/gotest.tools/v3
    constraint: v3.5.2
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/pgregory.net/rapid
    constraint: v1.3.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
  - target: go/sigs.k8s.io/yaml
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cosmos/cosmos-sdk/@v/v0.55.2.mod
    basis: declared
---

The manifest declares google.golang.org/grpc, a networking dependency that can perform requests when used.
