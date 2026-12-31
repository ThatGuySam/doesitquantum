---
schema_version: 3
description: The MongoDB supported driver for Go.
description_source: https://pkg.go.dev/go.mongodb.org/mongo-driver/v2
latest_known_version: "v2.11.0"
latest_known_version_source: https://proxy.golang.org/go.mongodb.org/mongo-driver/v2/@latest
latest_known_version_checked: 2026-12-31
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases:
  - go/go.mongodb.org/mongo-driver/v2
registry: go/go.mongodb.org/mongo-driver/v2
id: go.mongodb.org/mongo-driver
name: MongoDB Go driver
kind: package
ecosystem: go
vendor: mongodb
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: "SetTLSConfig accepts a Go tls.Config for cluster connections. Client-side encryption has separate settings."
  sources:
    - url: https://github.com/mongodb/mongo-go-driver
      title: mongodb/mongo-go-driver repository description
      published: null
      accessed: 2026-12-03
      quote: The Official Golang driver for MongoDB
    - url: https://github.com/mongodb/mongo-go-driver/releases/tag/v2.11.0
      title: "MongoDB Go Driver release notes"
      published: null
      accessed: "2026-12-12"
      quote: "Full Changelog: v2.10.2...v2.11.0"
    - url: https://raw.githubusercontent.com/mongodb/mongo-go-driver/v2.11.0/mongo/options/clientoptions.go
      title: MongoDB Go driver v2.11.0 client TLS options
      published: null
      accessed: 2026-12-31
      quote: "func (c *ClientOptions) SetTLSConfig(cfg *tls.Config) *ClientOptions {\n\tc.TLSConfig = cfg"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Inherits from Go crypto/tls.
  sources:
    - url: https://github.com/mongodb/mongo-go-driver
      title: mongodb/mongo-go-driver repository description
      published: null
      accessed: 2026-12-03
      quote: The Official Golang driver for MongoDB
summary: The MongoDB Go driver relies on Go TLS for database connections. Client-side encryption uses a separately configured backend.
last_verified: 2026-12-31
confidence: primary
headline_scope: tls
scope_sources:
  - url: https://github.com/mongodb/mongo-go-driver
    title: mongodb/mongo-go-driver repository description
    published: null
    accessed: 2026-12-03
    quote: The Official Golang driver for MongoDB
    id: key-exchange-1
  - url: https://github.com/mongodb/mongo-go-driver
    title: mongodb/mongo-go-driver repository description
    published: null
    accessed: 2026-12-03
    quote: The Official Golang driver for MongoDB
    id: signatures-1
scopes:
  - id: tls
    label: TLS database client connection
    operation: tls
    plane: data
    applies_when: The driver connects to a MongoDB server over TLS.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from Go crypto/tls or client-side encryption backend.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
versions:
  - version: v1.17.7
    released: '2026-01-21'
    source: https://proxy.golang.org/go.mongodb.org/mongo-driver/@v/v1.17.7.info
    key_exchange:
      status: unknown
      since_version: null
      algorithm: null
      note: The driver delegates TLS key exchange to the configured Go client. The handshake group is unverified.
      sources:
        - url: https://raw.githubusercontent.com/mongodb/mongo-go-driver/v1.17.7/mongo/options/clientoptions.go
          title: MongoDB Go driver v1.17.7 TLS options
          published: null
          accessed: '2026-12-29'
          quote: SetTLSConfig specifies a tls.Config instance to use use to configure TLS on all connections created to the cluster.
    signatures:
      status: unknown
      since_version: null
      algorithm: null
      note: The TLS configuration does not establish which certificate or signature algorithm a connection uses.
      sources:
        - url: https://raw.githubusercontent.com/mongodb/mongo-go-driver/v1.17.7/mongo/options/clientoptions.go
          title: MongoDB Go driver v1.17.7 TLS options
          published: null
          accessed: '2026-12-29'
          quote: func (c *ClientOptions) SetTLSConfig(cfg *tls.Config) *ClientOptions {
    summary: The Go driver accepts a TLS configuration for database connections. The Go build, options and peer determine the active algorithms.
    scopes:
      - id: tls
        label: TLS database client connection
        operation: tls
        plane: data
        applies_when: The Go driver accepts a TLS configuration for database connections. The Go build, options and peer determine the active algorithms.
        roles:
          - client
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - signatures-1
        claims:
          - role: client
            capability: key_exchange
            status: unknown
            note: The driver delegates TLS key exchange to the configured Go client. The handshake group is unverified.
            source_refs:
              - key-exchange-1
        dependency_review:
          key_exchange: unreviewed
          signatures: unreviewed
        requirements: []
    headline_scope: tls
    scope_sources:
      - url: https://raw.githubusercontent.com/mongodb/mongo-go-driver/v1.17.7/mongo/options/clientoptions.go
        title: MongoDB Go driver v1.17.7 TLS options
        published: null
        accessed: '2026-12-29'
        quote: SetTLSConfig specifies a tls.Config instance to use use to configure TLS on all connections created to the cluster.
        id: key-exchange-1
      - url: https://raw.githubusercontent.com/mongodb/mongo-go-driver/v1.17.7/mongo/options/clientoptions.go
        title: MongoDB Go driver v1.17.7 TLS options
        published: null
        accessed: '2026-12-29'
        quote: func (c *ClientOptions) SetTLSConfig(cfg *tls.Config) *ClientOptions {
        id: signatures-1
    registry: go/go.mongodb.org/mongo-driver
    applicability:
      value: applicable
      reason_code: dependency
      reason: The client uses Go TLS for encrypted database connections.
    dependencies:
      - target: go/github.com/davecgh/go-spew
        constraint: v1.1.1
        usage: runtime
        source: https://proxy.golang.org/go.mongodb.org/mongo-driver/@v/v1.17.7.mod
        basis: declared
      - target: go/github.com/golang/snappy
        constraint: v0.0.4
        usage: runtime
        source: https://proxy.golang.org/go.mongodb.org/mongo-driver/@v/v1.17.7.mod
        basis: declared
      - target: go/github.com/google/go-cmp
        constraint: v0.6.0
        usage: runtime
        source: https://proxy.golang.org/go.mongodb.org/mongo-driver/@v/v1.17.7.mod
        basis: declared
      - target: go/github.com/klauspost/compress
        constraint: v1.16.7
        usage: runtime
        source: https://proxy.golang.org/go.mongodb.org/mongo-driver/@v/v1.17.7.mod
        basis: declared
      - target: go/github.com/montanaflynn/stats
        constraint: v0.7.1
        usage: runtime
        source: https://proxy.golang.org/go.mongodb.org/mongo-driver/@v/v1.17.7.mod
        basis: declared
      - target: go/github.com/xdg-go/scram
        constraint: v1.1.2
        usage: runtime
        source: https://proxy.golang.org/go.mongodb.org/mongo-driver/@v/v1.17.7.mod
        basis: declared
      - target: go/github.com/xdg-go/stringprep
        constraint: v1.0.4
        usage: runtime
        source: https://proxy.golang.org/go.mongodb.org/mongo-driver/@v/v1.17.7.mod
        basis: declared
      - target: go/github.com/youmark/pkcs8
        constraint: v0.0.0-20240726163527-a2c0da244d78
        usage: runtime
        source: https://proxy.golang.org/go.mongodb.org/mongo-driver/@v/v1.17.7.mod
        basis: declared
      - target: go/golang.org/x/crypto
        constraint: v0.26.0
        usage: runtime
        source: https://proxy.golang.org/go.mongodb.org/mongo-driver/@v/v1.17.7.mod
        basis: declared
      - target: go/golang.org/x/sync
        constraint: v0.8.0
        usage: runtime
        source: https://proxy.golang.org/go.mongodb.org/mongo-driver/@v/v1.17.7.mod
        basis: declared
  - version: v1.17.10
    released: '2026-09-10'
    source: https://proxy.golang.org/go.mongodb.org/mongo-driver/@v/v1.17.10.info
    key_exchange:
      status: unknown
      since_version: null
      algorithm: null
      note: The driver delegates TLS key exchange to the configured Go client. The handshake group is unverified.
      sources:
        - url: https://raw.githubusercontent.com/mongodb/mongo-go-driver/v1.17.10/mongo/options/clientoptions.go
          title: MongoDB Go driver v1.17.10 TLS options
          published: null
          accessed: '2026-12-29'
          quote: SetTLSConfig specifies a tls.Config instance to use use to configure TLS on all connections created to the cluster.
    signatures:
      status: unknown
      since_version: null
      algorithm: null
      note: The TLS configuration does not establish which certificate or signature algorithm a connection uses.
      sources:
        - url: https://raw.githubusercontent.com/mongodb/mongo-go-driver/v1.17.10/mongo/options/clientoptions.go
          title: MongoDB Go driver v1.17.10 TLS options
          published: null
          accessed: '2026-12-29'
          quote: func (c *ClientOptions) SetTLSConfig(cfg *tls.Config) *ClientOptions {
    summary: The Go driver accepts a TLS configuration for database connections. The Go build, options and peer determine the active algorithms.
    scopes:
      - id: tls
        label: TLS database client connection
        operation: tls
        plane: data
        applies_when: The Go driver accepts a TLS configuration for database connections. The Go build, options and peer determine the active algorithms.
        roles:
          - client
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - signatures-1
        claims:
          - role: client
            capability: key_exchange
            status: unknown
            note: The driver delegates TLS key exchange to the configured Go client. The handshake group is unverified.
            source_refs:
              - key-exchange-1
        dependency_review:
          key_exchange: unreviewed
          signatures: unreviewed
        requirements: []
    headline_scope: tls
    scope_sources:
      - url: https://raw.githubusercontent.com/mongodb/mongo-go-driver/v1.17.10/mongo/options/clientoptions.go
        title: MongoDB Go driver v1.17.10 TLS options
        published: null
        accessed: '2026-12-29'
        quote: SetTLSConfig specifies a tls.Config instance to use use to configure TLS on all connections created to the cluster.
        id: key-exchange-1
      - url: https://raw.githubusercontent.com/mongodb/mongo-go-driver/v1.17.10/mongo/options/clientoptions.go
        title: MongoDB Go driver v1.17.10 TLS options
        published: null
        accessed: '2026-12-29'
        quote: func (c *ClientOptions) SetTLSConfig(cfg *tls.Config) *ClientOptions {
        id: signatures-1
    registry: go/go.mongodb.org/mongo-driver
    applicability:
      value: applicable
      reason_code: dependency
      reason: The client uses Go TLS for encrypted database connections.
    dependencies:
      - target: go/github.com/davecgh/go-spew
        constraint: v1.1.1
        usage: runtime
        source: https://proxy.golang.org/go.mongodb.org/mongo-driver/@v/v1.17.10.mod
        basis: declared
      - target: go/github.com/golang/snappy
        constraint: v0.0.4
        usage: runtime
        source: https://proxy.golang.org/go.mongodb.org/mongo-driver/@v/v1.17.10.mod
        basis: declared
      - target: go/github.com/google/go-cmp
        constraint: v0.6.0
        usage: runtime
        source: https://proxy.golang.org/go.mongodb.org/mongo-driver/@v/v1.17.10.mod
        basis: declared
      - target: go/github.com/klauspost/compress
        constraint: v1.16.7
        usage: runtime
        source: https://proxy.golang.org/go.mongodb.org/mongo-driver/@v/v1.17.10.mod
        basis: declared
      - target: go/github.com/montanaflynn/stats
        constraint: v0.7.1
        usage: runtime
        source: https://proxy.golang.org/go.mongodb.org/mongo-driver/@v/v1.17.10.mod
        basis: declared
      - target: go/github.com/xdg-go/scram
        constraint: v1.1.2
        usage: runtime
        source: https://proxy.golang.org/go.mongodb.org/mongo-driver/@v/v1.17.10.mod
        basis: declared
      - target: go/github.com/xdg-go/stringprep
        constraint: v1.0.4
        usage: runtime
        source: https://proxy.golang.org/go.mongodb.org/mongo-driver/@v/v1.17.10.mod
        basis: declared
      - target: go/github.com/youmark/pkcs8
        constraint: v0.0.0-20240726163527-a2c0da244d78
        usage: runtime
        source: https://proxy.golang.org/go.mongodb.org/mongo-driver/@v/v1.17.10.mod
        basis: declared
      - target: go/golang.org/x/crypto
        constraint: v0.26.0
        usage: runtime
        source: https://proxy.golang.org/go.mongodb.org/mongo-driver/@v/v1.17.10.mod
        basis: declared
      - target: go/golang.org/x/sync
        constraint: v0.8.0
        usage: runtime
        source: https://proxy.golang.org/go.mongodb.org/mongo-driver/@v/v1.17.10.mod
        basis: declared
  - version: v2.10.1
    released: 2026-11-19
    source: https://proxy.golang.org/go.mongodb.org/mongo-driver/v2/@v/v2.10.1.info
    key_exchange:
      status: unknown
      since_version: null
      algorithm: null
      note: Inherits from Go crypto/tls or client-side encryption backend.
      sources:
        - url: https://github.com/mongodb/mongo-go-driver
          title: mongodb/mongo-go-driver repository description
          published: null
          accessed: 2026-12-03
          quote: The Official Golang driver for MongoDB
    signatures:
      status: unknown
      since_version: null
      algorithm: null
      note: Inherits from Go crypto/tls.
      sources:
        - url: https://github.com/mongodb/mongo-go-driver
          title: mongodb/mongo-go-driver repository description
          published: null
          accessed: 2026-12-03
          quote: The Official Golang driver for MongoDB
    summary: Check Go crypto/tls or client-side encryption backend for the effective algorithms.
    scopes:
      - id: tls
        label: TLS database client connection
        operation: tls
        plane: data
        applies_when: Check Go crypto/tls or client-side encryption backend for the effective algorithms.
        roles:
          - client
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - signatures-1
        claims:
          - role: client
            capability: key_exchange
            status: unknown
            note: Inherits from Go crypto/tls or client-side encryption backend.
            source_refs:
              - key-exchange-1
        dependency_review:
          key_exchange: unreviewed
          signatures: unreviewed
        requirements: []
    headline_scope: tls
    scope_sources:
      - url: https://github.com/mongodb/mongo-go-driver
        title: mongodb/mongo-go-driver repository description
        published: null
        accessed: 2026-12-03
        quote: The Official Golang driver for MongoDB
        id: key-exchange-1
      - url: https://github.com/mongodb/mongo-go-driver
        title: mongodb/mongo-go-driver repository description
        published: null
        accessed: 2026-12-03
        quote: The Official Golang driver for MongoDB
        id: signatures-1
    registry: go/go.mongodb.org/mongo-driver/v2
    applicability:
      value: applicable
      reason_code: dependency
      reason: The product uses network or public-key operations supplied by another component.
dependencies:
  - target: go/github.com/davecgh/go-spew
    constraint: v1.1.1
    usage: runtime
    source: https://proxy.golang.org/go.mongodb.org/mongo-driver/v2/@v/v2.11.0.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/go.mongodb.org/mongo-driver/v2/@v/v2.11.0.mod
    basis: declared
  - target: go/github.com/klauspost/compress
    constraint: v1.20.3
    usage: runtime
    source: https://proxy.golang.org/go.mongodb.org/mongo-driver/v2/@v/v2.11.0.mod
    basis: declared
  - target: go/github.com/xdg-go/scram
    constraint: v1.4.0
    usage: runtime
    source: https://proxy.golang.org/go.mongodb.org/mongo-driver/v2/@v/v2.11.0.mod
    basis: declared
  - target: go/github.com/xdg-go/stringprep
    constraint: v1.0.4
    usage: runtime
    source: https://proxy.golang.org/go.mongodb.org/mongo-driver/v2/@v/v2.11.0.mod
    basis: declared
  - target: go/github.com/youmark/pkcs8
    constraint: v0.0.0-20240726163527-a2c0da244d78
    usage: runtime
    source: https://proxy.golang.org/go.mongodb.org/mongo-driver/v2/@v/v2.11.0.mod
    basis: declared
  - target: go/golang.org/x/crypto
    constraint: v0.55.0
    usage: runtime
    source: https://proxy.golang.org/go.mongodb.org/mongo-driver/v2/@v/v2.11.0.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.58.0
    usage: runtime
    source: https://proxy.golang.org/go.mongodb.org/mongo-driver/v2/@v/v2.11.0.mod
    basis: declared
  - target: go/golang.org/x/sync
    constraint: v0.22.0
    usage: runtime
    source: https://proxy.golang.org/go.mongodb.org/mongo-driver/v2/@v/v2.11.0.mod
    basis: declared
---

The MongoDB Go driver relies on Go TLS for database connections. Client-side encryption uses a separately configured backend.
