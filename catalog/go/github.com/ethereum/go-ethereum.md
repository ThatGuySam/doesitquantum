---
schema_version: 3
description: Package ethereum defines interfaces for interacting with Ethereum.
description_source: https://pkg.go.dev/github.com/ethereum/go-ethereum
latest_known_version: v1.17.12
latest_known_version_source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@latest
latest_known_version_checked: 2026-12-23
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: go/github.com/ethereum/go-ethereum
id: "github.com/ethereum/go-ethereum"
name: "github.com/ethereum/go-ethereum"
kind: "package"
ecosystem: "go"
vendor: "ethereum"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "This status covers its own classical ECIES and peer-encryption mechanisms."
  sources:
    - url: "https://raw.githubusercontent.com/ethereum/go-ethereum/master/crypto/ecies/ecies.go"
      title: "raw.githubusercontent.com · ecies.go"
      published: null
      accessed: "2026-12-03"
      quote: "ExportECDSA exports an ECIES public key as an ECDSA public key."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "Ethereum signing uses classical secp256k1 ECDSA."
  sources:
    - url: "https://raw.githubusercontent.com/ethereum/go-ethereum/master/crypto/signature_cgo.go"
      title: "raw.githubusercontent.com · signature_cgo.go"
      published: null
      accessed: "2026-12-03"
      quote: "Sign calculates an ECDSA signature."
summary: "Geth uses classical ECIES for peer encryption and ECDSA on secp256k1 for transaction signatures."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: p2p-transport
scope_sources:
  - url: https://raw.githubusercontent.com/ethereum/go-ethereum/master/crypto/ecies/ecies.go
    title: raw.githubusercontent.com · ecies.go
    published: null
    accessed: '2026-12-03'
    quote: ExportECDSA exports an ECIES public key as an ECDSA public key.
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/ethereum/go-ethereum/master/crypto/signature_cgo.go
    title: raw.githubusercontent.com · signature_cgo.go
    published: null
    accessed: '2026-12-03'
    quote: Sign calculates an ECDSA signature.
    id: signatures-1
  - id: registry-1
    url: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.11.mod
    title: github.com/ethereum/go-ethereum v1.17.11 registry dependency declaration
    quote: github.com/decred/dcrd/dcrec/secp256k1/v4 v4.0.1
    published: null
    accessed: '2026-12-03'
scopes:
  - id: p2p-transport
    label: Geth peer transport
    operation: p2p-transport
    plane: data
    applies_when: Geth encrypts peer communications with its ECIES implementation.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: peer
        capability: key_exchange
        status: not-pq
        note: This status covers its own classical ECIES and peer-encryption mechanisms.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: transaction-signing
    label: Geth transaction signing
    operation: transaction-signing
    plane: data
    applies_when: Geth signs an Ethereum transaction with a secp256k1 key.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: Ethereum signing uses classical secp256k1 ECDSA.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: requirement-1
        role: local
        capability: signatures
        group: v4
        target: go/github.com/decred/dcrd/dcrec/secp256k1/v4
        version_constraint: v4.0.1
        applies_when: The Geth build uses the Decred secp256k1 implementation for transaction signing.
        feature: secp256k1 signing backend on supported builds
        source_refs:
          - registry-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The v1.17.11 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: go/github.com/0xPolygonHermez/zisk/ziskasm/lang/go
    constraint: v0.0.0-20261103142117-f557332704da
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/Azure/azure-sdk-for-go/sdk/storage/azblob
    constraint: v1.2.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/Microsoft/go-winio
    constraint: v0.6.2
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/ProjectZKM/Ziren/crates/go-runtime/zkvm_runtime
    constraint: v0.0.0-20251001021608-1fe7b43fc4d6
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/VictoriaMetrics/fastcache
    constraint: v1.13.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/attestantio/go-eth2-client
    constraint: v0.30.1
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/aws/aws-sdk-go-v2
    constraint: v1.21.2
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/aws/aws-sdk-go-v2/config
    constraint: v1.18.45
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/aws/aws-sdk-go-v2/credentials
    constraint: v1.13.43
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/aws/aws-sdk-go-v2/service/route53
    constraint: v1.30.2
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/cloudflare/cloudflare-go
    constraint: v0.114.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/cockroachdb/pebble
    constraint: v1.1.5
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/cockroachdb/pebble/v2
    constraint: v2.1.4
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/consensys/gnark-crypto
    constraint: v0.18.1
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/crate-crypto/go-eth-kzg
    constraint: v1.5.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/davecgh/go-spew
    constraint: v1.1.1
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/dchest/siphash
    constraint: v1.2.3
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/deckarep/golang-set/v2
    constraint: v2.6.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/decred/dcrd/dcrec/secp256k1/v4
    constraint: v4.0.1
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/donovanhide/eventsource
    constraint: v0.0.0-20210830082556-c59027999da0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/dop251/goja
    constraint: v0.0.0-20230605162241-28ee0ee714f3
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/dunglas/httpsfv
    constraint: v1.1.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/ethereum/c-kzg-4844/v2
    constraint: v2.1.8
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/ethereum/go-bigmodexpfix
    constraint: v0.0.0-20250911101455-f9e208c548ab
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/ethereum/hid
    constraint: v1.0.1-0.20260421154323-c2ab8d9bf68a
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/ferranbt/fastssz
    constraint: v0.1.4
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/fjl/jsonw
    constraint: v0.1.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/fsnotify/fsnotify
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/gballet/go-libpcsclite
    constraint: v0.0.0-20190607065134-2772fd86a8ff
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/gofrs/flock
    constraint: v0.12.1
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/golang-jwt/jwt/v4
    constraint: v4.5.2
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/golang/snappy
    constraint: v1.0.1-0.20260716114414-9ae09f520e93
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/google/gofuzz
    constraint: v1.2.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/google/pprof
    constraint: v0.0.0-20230207041349-798e818bf904
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/google/uuid
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/gorilla/websocket
    constraint: v1.4.2
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/grafana/pyroscope-go
    constraint: v1.2.7
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/graph-gophers/graphql-go
    constraint: v1.3.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/hashicorp/go-bexpr
    constraint: v0.1.10
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/holiman/billy
    constraint: v0.0.0-20250707135307-f2f9b9aae7db
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/holiman/bloomfilter/v2
    constraint: v2.0.3
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/holiman/uint256
    constraint: v1.3.2
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/huin/goupnp
    constraint: v1.3.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/influxdata/influxdb-client-go/v2
    constraint: v2.4.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/influxdata/influxdb1-client
    constraint: v0.0.0-20220302092344-a9ab5670611c
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/jackpal/go-nat-pmp
    constraint: v1.0.2
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/jedisct1/go-minisign
    constraint: v0.0.0-20230811132847-661be99b8267
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/mattn/go-colorable
    constraint: v0.1.14
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/mattn/go-isatty
    constraint: v0.0.20
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/naoina/toml
    constraint: v0.1.2-0.20170918210437-9fafd6967416
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/peterh/liner
    constraint: v1.1.1-0.20190123174540-a2c9a5303de7
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/pion/stun/v3
    constraint: v3.1.7
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/protolambda/bls12-381-util
    constraint: v0.1.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/quic-go/quic-go
    constraint: v0.60.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/quic-go/webtransport-go
    constraint: v0.11.1
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/rs/cors
    constraint: v1.7.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/status-im/keycard-go
    constraint: v0.2.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/supranational/blst
    constraint: v0.3.16
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/syndtr/goleveldb
    constraint: v1.0.1-0.20210819022825-2ae1ddf74ef7
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/urfave/cli/v2
    constraint: v2.27.5
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/github.com/zeebo/blake3
    constraint: v0.2.4
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel
    constraint: v1.46.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/exporters/otlp/otlptrace
    constraint: v1.46.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc
    constraint: v1.46.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp
    constraint: v1.46.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/sdk
    constraint: v1.46.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/trace
    constraint: v1.46.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/go.uber.org/automaxprocs
    constraint: v1.5.2
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/go.uber.org/goleak
    constraint: v1.3.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/golang.org/x/crypto
    constraint: v0.55.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/golang.org/x/sync
    constraint: v0.22.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.47.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/golang.org/x/text
    constraint: v0.41.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/golang.org/x/time
    constraint: v0.14.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/golang.org/x/tools
    constraint: v0.49.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.12
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/gopkg.in/natefinch/lumberjack.v2
    constraint: v2.2.1
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
  - target: go/gopkg.in/yaml.v3
    constraint: v3.0.1
    usage: runtime
    source: https://proxy.golang.org/github.com/ethereum/go-ethereum/@v/v1.17.12.mod
    basis: declared
---

Geth uses classical ECIES for peer encryption and ECDSA on secp256k1 for transaction signatures.
