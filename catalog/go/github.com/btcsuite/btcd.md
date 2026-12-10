---
schema_version: 3
description: btcd is a full-node bitcoin implementation written in Go.
description_source: https://packages.ecosyste.ms/api/v1/registries/proxy.golang.org/packages?sort=dependent_packages_count&order=desc&per_page=100&page=2
latest_known_version: v0.27.0
latest_known_version_source: https://proxy.golang.org/github.com/btcsuite/btcd/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares github.com/gorilla/websocket, a networking dependency that can perform requests when used.
aliases: []
registry: go/github.com/btcsuite/btcd
id: github.com/btcsuite/btcd
name: github.com/btcsuite/btcd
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
upstream_url: https://github.com/btcsuite/btcd
dependencies:
  - target: go/github.com/btcsuite/btcd/address/v2
    constraint: v2.0.1
    usage: runtime
    source: https://proxy.golang.org/github.com/btcsuite/btcd/@v/v0.27.0.mod
    basis: declared
  - target: go/github.com/btcsuite/btcd/btcec/v2
    constraint: v2.5.1
    usage: runtime
    source: https://proxy.golang.org/github.com/btcsuite/btcd/@v/v0.27.0.mod
    basis: declared
  - target: go/github.com/btcsuite/btcd/btcutil/v2
    constraint: v2.0.2
    usage: runtime
    source: https://proxy.golang.org/github.com/btcsuite/btcd/@v/v0.27.0.mod
    basis: declared
  - target: go/github.com/btcsuite/btcd/chaincfg/v2
    constraint: v2.0.0
    usage: runtime
    source: https://proxy.golang.org/github.com/btcsuite/btcd/@v/v0.27.0.mod
    basis: declared
  - target: go/github.com/btcsuite/btcd/chainhash/v2
    constraint: v2.0.0
    usage: runtime
    source: https://proxy.golang.org/github.com/btcsuite/btcd/@v/v0.27.0.mod
    basis: declared
  - target: go/github.com/btcsuite/btcd/txscript/v2
    constraint: v2.0.1
    usage: runtime
    source: https://proxy.golang.org/github.com/btcsuite/btcd/@v/v0.27.0.mod
    basis: declared
  - target: go/github.com/btcsuite/btcd/v2transport
    constraint: v1.1.0
    usage: runtime
    source: https://proxy.golang.org/github.com/btcsuite/btcd/@v/v0.27.0.mod
    basis: declared
  - target: go/github.com/btcsuite/btcd/wire/v2
    constraint: v2.0.2
    usage: runtime
    source: https://proxy.golang.org/github.com/btcsuite/btcd/@v/v0.27.0.mod
    basis: declared
  - target: go/github.com/btcsuite/btclog
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/github.com/btcsuite/btcd/@v/v0.27.0.mod
    basis: declared
  - target: go/github.com/davecgh/go-spew
    constraint: v1.1.1
    usage: runtime
    source: https://proxy.golang.org/github.com/btcsuite/btcd/@v/v0.27.0.mod
    basis: declared
  - target: go/github.com/decred/dcrd/container/lru
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/github.com/btcsuite/btcd/@v/v0.27.0.mod
    basis: declared
  - target: go/github.com/gorilla/websocket
    constraint: v1.5.3
    usage: runtime
    source: https://proxy.golang.org/github.com/btcsuite/btcd/@v/v0.27.0.mod
    basis: declared
  - target: go/github.com/jessevdk/go-flags
    constraint: v1.6.1
    usage: runtime
    source: https://proxy.golang.org/github.com/btcsuite/btcd/@v/v0.27.0.mod
    basis: declared
  - target: go/github.com/jrick/logrotate
    constraint: v1.1.2
    usage: runtime
    source: https://proxy.golang.org/github.com/btcsuite/btcd/@v/v0.27.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/github.com/btcsuite/btcd/@v/v0.27.0.mod
    basis: declared
  - target: go/github.com/syndtr/goleveldb
    constraint: v1.0.1-0.20220721030215-126854af5e6d
    usage: runtime
    source: https://proxy.golang.org/github.com/btcsuite/btcd/@v/v0.27.0.mod
    basis: declared
  - target: go/golang.org/x/crypto
    constraint: v0.57.0
    usage: runtime
    source: https://proxy.golang.org/github.com/btcsuite/btcd/@v/v0.27.0.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.60.0
    usage: runtime
    source: https://proxy.golang.org/github.com/btcsuite/btcd/@v/v0.27.0.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.48.0
    usage: runtime
    source: https://proxy.golang.org/github.com/btcsuite/btcd/@v/v0.27.0.mod
    basis: declared
  - target: go/golang.org/x/time
    constraint: v0.16.0
    usage: runtime
    source: https://proxy.golang.org/github.com/btcsuite/btcd/@v/v0.27.0.mod
    basis: declared
  - target: go/pgregory.net/rapid
    constraint: v1.3.0
    usage: runtime
    source: https://proxy.golang.org/github.com/btcsuite/btcd/@v/v0.27.0.mod
    basis: declared
---

The manifest declares github.com/gorilla/websocket, a networking dependency that can perform requests when used.
