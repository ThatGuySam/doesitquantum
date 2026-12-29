---
schema_version: 3
description: This repository contains Go libraries that are shared across Prometheus components and libraries.
description_source: https://pkg.go.dev/github.com/prometheus/common
latest_known_version: v0.75.0
latest_known_version_source: https://proxy.golang.org/github.com/prometheus/common/@latest
latest_known_version_checked: 2026-12-24
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/github.com/prometheus/common
id: "github.com/prometheus/common"
name: "github.com/prometheus/common"
kind: "package"
ecosystem: "go"
vendor: "prometheus"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Prometheus Common passes the configured minimum and maximum TLS versions to Go’s TLS client."
  sources:
    - url: "https://github.com/prometheus/common"
      title: "prometheus/common repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Go libraries shared across Prometheus components and libraries."
    - url: "https://raw.githubusercontent.com/prometheus/common/v0.74.0/config/http_config.go"
      title: "github.com/prometheus/common v0.74.0 TLS configuration"
      published: null
      accessed: "2026-12-15"
      quote: "MinVersion:         uint16(cfg.MinVersion),\n\t\tMaxVersion:         uint16(cfg.MaxVersion),"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go net/http and crypto/tls."
  sources:
    - url: "https://github.com/prometheus/common"
      title: "prometheus/common repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Go libraries shared across Prometheus components and libraries."
summary: "Prometheus Common passes the configured minimum and maximum TLS versions to Go’s TLS client. The selected key exchange and signature algorithms remain unverified."
last_verified: "2026-12-15"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/prometheus/common
    title: prometheus/common repository description
    published: null
    accessed: '2026-12-03'
    quote: Go libraries shared across Prometheus components and libraries.
    id: key-exchange-1
  - url: https://github.com/prometheus/common
    title: prometheus/common repository description
    published: null
    accessed: '2026-12-03'
    quote: Go libraries shared across Prometheus components and libraries.
    id: signatures-1
  - url: https://raw.githubusercontent.com/prometheus/common/v0.74.0/config/http_config.go
    title: github.com/prometheus/common v0.74.0 TLS configuration
    published: null
    accessed: 2026-12-15
    quote: "MinVersion:         uint16(cfg.MinVersion),\n\t\tMaxVersion:         uint16(cfg.MaxVersion),"
    id: tls-config
  - id: pm-client
    url: https://raw.githubusercontent.com/prometheus/common/4480bd0833ee06701ffa8710a086a9aa9d8848ae/config/http_config.go
    title: common v0.75.0 config/http_config.go
    published: null
    accessed: '2026-12-29'
    quote: rt, err := NewRoundTripperFromConfig(cfg, name, optFuncs...)
  - id: pm-http
    url: https://raw.githubusercontent.com/prometheus/common/4480bd0833ee06701ffa8710a086a9aa9d8848ae/config/http_config.go
    title: common v0.75.0 config/http_config.go
    published: null
    accessed: '2026-12-29'
    quote: var rt http.RoundTripper = &http.Transport{
  - id: pm-tls
    url: https://raw.githubusercontent.com/prometheus/common/4480bd0833ee06701ffa8710a086a9aa9d8848ae/config/http_config.go
    title: common v0.75.0 config/http_config.go
    published: null
    accessed: '2026-12-29'
    quote: 'TLSClientConfig:       tlsConfig,'
  - id: module-floor-1
    url: https://raw.githubusercontent.com/prometheus/common/4480bd0833ee06701ffa8710a086a9aa9d8848ae/go.mod
    title: common v0.75.0 go.mod
    published: null
    accessed: '2026-12-29'
    quote: go 1.26.0
  - id: pm-default
    url: https://raw.githubusercontent.com/prometheus/common/4480bd0833ee06701ffa8710a086a9aa9d8848ae/config/http_config.go
    title: common v0.75.0 config/http_config.go
    published: null
    accessed: '2026-12-29'
    quote: "DefaultHTTPClientConfig = HTTPClientConfig{\n\t\tFollowRedirects: true,\n\t\tEnableHTTP2:     true,\n\t}"
  - id: pm-options
    url: https://raw.githubusercontent.com/prometheus/common/4480bd0833ee06701ffa8710a086a9aa9d8848ae/config/http_config.go
    title: common v0.75.0 config/http_config.go
    published: null
    accessed: '2026-12-29'
    quote: 'newTLSConfigFunc: NewTLSConfigWithContext,'
  - id: pm-create
    url: https://raw.githubusercontent.com/prometheus/common/4480bd0833ee06701ffa8710a086a9aa9d8848ae/config/http_config.go
    title: common v0.75.0 config/http_config.go
    published: null
    accessed: '2026-12-29'
    quote: tlsConfig, err := opts.newTLSConfigFunc(ctx, &cfg.TLSConfig, WithSecretManager(opts.secretManager))
  - id: pm-settings
    url: https://raw.githubusercontent.com/prometheus/common/4480bd0833ee06701ffa8710a086a9aa9d8848ae/config/http_config.go
    title: common v0.75.0 config/http_config.go
    published: null
    accessed: '2026-12-29'
    quote: "tlsConfig := &tls.Config{\n\t\tInsecureSkipVerify: cfg.InsecureSkipVerify,\n\t\tMinVersion:         uint16(cfg.MinVersion),\n\t\tMaxVersion:         uint16(cfg.MaxVersion),\n\t}"
  - id: pm-return
    url: https://raw.githubusercontent.com/prometheus/common/4480bd0833ee06701ffa8710a086a9aa9d8848ae/config/http_config.go
    title: common v0.75.0 config/http_config.go
    published: null
    accessed: '2026-12-29'
    quote: return newRT(tlsConfig)
  - id: pm-override
    url: https://raw.githubusercontent.com/prometheus/common/4480bd0833ee06701ffa8710a086a9aa9d8848ae/config/http_config.go
    title: common v0.75.0 config/http_config.go
    published: null
    accessed: '2026-12-29'
    quote: WithNewTLSConfigFunc allows you to override the func that creates the TLS config
  - id: tls-max
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go
    title: Go 1.27.5 crypto/tls/common.go
    published: null
    accessed: '2026-12-29'
    quote: "By default, the maximum version supported by this package is used,\n\t// which is currently TLS 1.3."
  - id: http-config
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/transport.go
    title: Go 1.27.5 net/http/transport.go
    published: null
    accessed: '2026-12-29'
    quote: cfg := cloneTLSConfig(pconn.t.TLSClientConfig)
  - id: http-client
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/transport.go
    title: Go 1.27.5 net/http/transport.go
    published: null
    accessed: '2026-12-29'
    quote: tlsConn := tls.Client(plainConn, cfg)
  - id: tls-empty
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go
    title: Go 1.27.5 crypto/tls/common.go
    published: null
    accessed: '2026-12-29'
    quote: "If empty, the default\n\t// will be used."
  - id: tls-hello
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go
    title: Go 1.27.5 crypto/tls/common.go
    published: null
    accessed: '2026-12-29'
    quote: "In the initial TLS 1.3 ClientHello, clients using the default\n\t// CurvePreferences send a [CurveP384] key share alongside [X25519MLKEM768],\n\t// or on its own if post-quantum key exchanges are disabled."
  - id: tls-selected
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/handshake_client_tls13.go
    title: Go 1.27.5 crypto/tls/handshake_client_tls13.go
    published: null
    accessed: '2026-12-29'
    quote: c.curveID = serverShare.group
  - id: tls-module
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/doc/godebug.md
    title: Go 1.27.5 doc/godebug.md
    published: null
    accessed: '2026-12-29'
    quote: "the defaults for the Go toolchain used to build the program,\namended to match the Go version listed in `go.mod`,"
  - id: tls-13
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go
    title: Go 1.27.5 crypto/tls/common.go
    published: null
    accessed: '2026-12-29'
    quote: ML-DSA codepoints are only defined for TLS 1.3.
  - id: tls-client-signatures
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/handshake_client.go
    title: Go 1.27.5 crypto/tls/handshake_client.go
    published: null
    accessed: '2026-12-29'
    quote: hello.supportedSignatureAlgorithms = supportedSignatureAlgorithms(minVersion, maxVersion)
  - id: tls-schemes
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/defaults.go
    title: Go 1.27.5 crypto/tls/defaults.go
    published: null
    accessed: '2026-12-29'
    quote: "MLDSA44,\n\t\tMLDSA65,\n\t\tMLDSA87,"
  - id: tls-proof
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/handshake_client_tls13.go
    title: Go 1.27.5 crypto/tls/handshake_client_tls13.go
    published: null
    accessed: '2026-12-29'
    quote: "if err := verifyHandshakeSignature(sigType, c.peerCertificates[0].PublicKey,\n\t\tsigHash, signed, certVerify.signature); err != nil {"
  - id: tls-verifier
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/auth.go
    title: Go 1.27.5 crypto/tls/auth.go
    published: null
    accessed: '2026-12-29'
    quote: if err := mldsa.Verify(pubKey, signed, sig, nil); err != nil {
  - id: tls-chain
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go
    title: Go 1.27.5 crypto/tls/common.go
    published: null
    accessed: '2026-12-29'
    quote: Omit ML-DSA from signature_algorithms_cert in Go 1.27
  - id: tls-fips
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go
    title: Go 1.27.5 crypto/tls/common.go
    published: null
    accessed: '2026-12-29'
    quote: ML-DSA is not available in FIPS 140-3 module v1.0.0.
scopes:
  - id: tls
    label: Prometheus common outbound HTTP TLS
    operation: tls
    plane: data
    applies_when: A Prometheus component uses the common Go library to create an HTTPS client.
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
        note: Prometheus Common passes the configured minimum and maximum TLS versions to Go’s TLS client.
        source_refs:
          - key-exchange-1
          - tls-config
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: common-https-go127
    label: Prometheus Common 0.75.0 HTTPS client
    operation: tls
    plane: data
    applies_when: An HTTPS request uses config.NewClientFromConfig with unmodified DefaultHTTPClientConfig and no custom options or proxy. The build uses Go 1.27.5 with Go 1.27 main-module defaults, standard non-FIPS settings and a full TLS 1.3 handshake over TCP.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - pm-client
      - pm-http
      - pm-tls
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: Go offers X25519MLKEM768 alongside P-384. The HTTPS server selects the group and can choose a classical exchange.
        basis: primary
        algorithm: X25519MLKEM768
        since_version: null
        source_refs:
          - module-floor-1
          - pm-default
          - pm-client
          - pm-options
          - pm-create
          - pm-settings
          - pm-return
          - pm-http
          - pm-tls
          - pm-override
          - tls-max
          - http-config
          - http-client
          - tls-empty
          - tls-hello
          - tls-selected
          - tls-module
      - role: client
        capability: signatures
        status: pq-opt-in
        note: Go can verify an ML-DSA CertificateVerify signature when the HTTPS server uses a matching ML-DSA leaf and private key with a trusted chain. Issuer signatures and application credentials are separate.
        basis: primary
        algorithm: ML-DSA-44, ML-DSA-65 and ML-DSA-87
        since_version: null
        source_refs:
          - module-floor-1
          - pm-default
          - pm-client
          - pm-options
          - pm-create
          - pm-settings
          - pm-return
          - pm-http
          - pm-tls
          - pm-override
          - tls-max
          - http-config
          - http-client
          - tls-13
          - tls-client-signatures
          - tls-schemes
          - tls-proof
          - tls-verifier
          - tls-chain
          - tls-fips
    dependency_review:
      key_exchange:
        status: complete
        note: The standard TLS builder passes the default version limits to an HTTP transport. A custom TLS builder or a maximum below TLS 1.3 changes this path. The default groups apply in this build.
        source_refs:
          - module-floor-1
          - pm-default
          - pm-client
          - pm-options
          - pm-create
          - pm-settings
          - pm-return
          - pm-http
          - pm-tls
          - pm-override
          - tls-max
          - http-config
          - http-client
          - tls-hello
          - tls-selected
      signatures:
        status: complete
        note: The standard TLS builder passes the default version limits to an HTTP transport. A custom TLS builder or a maximum below TLS 1.3 changes this path. The peer must supply a compatible signing key and certificate.
        source_refs:
          - module-floor-1
          - pm-default
          - pm-client
          - pm-options
          - pm-create
          - pm-settings
          - pm-return
          - pm-http
          - pm-tls
          - pm-override
          - tls-max
          - http-config
          - http-client
          - tls-schemes
          - tls-proof
          - tls-verifier
    requirements:
      - id: go-offer
        role: client
        capability: key_exchange
        group: go-tls
        target: go/net/http
        version_constraint: Go 1.27.5
        applies_when: An HTTPS request uses config.NewClientFromConfig with unmodified DefaultHTTPClientConfig and no custom options or proxy. The build uses Go 1.27.5 with Go 1.27 main-module defaults, standard non-FIPS settings and a full TLS 1.3 handshake over TCP.
        feature: TLS 1.3 hybrid group offer
        source_refs:
          - pm-client
          - pm-http
          - pm-tls
          - http-config
          - http-client
        selection: selected
        evaluation:
          status: met
          bound_version: 1.27.5
          note: The standard TLS builder passes the default version limits to an HTTP transport. A custom TLS builder or a maximum below TLS 1.3 changes this path. The default groups apply in this build.
          source_refs:
            - module-floor-1
            - pm-default
            - pm-client
            - pm-options
            - pm-create
            - pm-settings
            - pm-return
            - pm-http
            - pm-tls
            - pm-override
            - tls-max
            - http-config
            - http-client
            - tls-hello
            - tls-selected
      - id: go-verification
        role: client
        capability: signatures
        group: go-tls
        target: go/net/http
        version_constraint: Go 1.27.5
        applies_when: An HTTPS request uses config.NewClientFromConfig with unmodified DefaultHTTPClientConfig and no custom options or proxy. The build uses Go 1.27.5 with Go 1.27 main-module defaults, standard non-FIPS settings and a full TLS 1.3 handshake over TCP.
        feature: TLS 1.3 CertificateVerify verification
        source_refs:
          - pm-client
          - pm-http
          - pm-tls
          - http-config
          - http-client
        selection: selected
        evaluation:
          status: setup
          bound_version: 1.27.5
          note: The standard TLS builder passes the default version limits to an HTTP transport. A custom TLS builder or a maximum below TLS 1.3 changes this path. The peer must supply a compatible signing key and certificate.
          source_refs:
            - module-floor-1
            - pm-default
            - pm-client
            - pm-options
            - pm-create
            - pm-settings
            - pm-return
            - pm-http
            - pm-tls
            - pm-override
            - tls-max
            - http-config
            - http-client
            - tls-schemes
            - tls-proof
            - tls-verifier
dependencies:
  - target: go/github.com/alecthomas/kingpin/v2
    constraint: v2.4.0
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.75.0.mod
    basis: declared
  - target: go/github.com/golang-jwt/jwt/v5
    constraint: v5.4.0
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.75.0.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.75.0.mod
    basis: declared
  - target: go/github.com/google/uuid
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.75.0.mod
    basis: declared
  - target: go/github.com/julienschmidt/httprouter
    constraint: v1.3.0
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.75.0.mod
    basis: declared
  - target: go/github.com/munnerz/goautoneg
    constraint: v0.0.0-20191010083416-a7dc8b61c822
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.75.0.mod
    basis: declared
  - target: go/github.com/mwitkow/go-conntrack
    constraint: v0.0.0-20190716064945-2f068394615f
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.75.0.mod
    basis: declared
  - target: go/github.com/pandatix/go-abnf
    constraint: v0.5.5
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.75.0.mod
    basis: declared
  - target: go/github.com/prometheus/client_model
    constraint: v0.6.3
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.75.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.75.0.mod
    basis: declared
  - target: go/go.yaml.in/yaml/v2
    constraint: v2.4.5
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.75.0.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.65.0
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.75.0.mod
    basis: declared
  - target: go/golang.org/x/oauth2
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.75.0.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.12
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.75.0.mod
    basis: declared
---

Prometheus Common passes the configured minimum and maximum TLS versions to Go’s TLS client. The selected key exchange and signature algorithms remain unverified.

[github.com/prometheus/common v0.74.0 TLS configuration](https://raw.githubusercontent.com/prometheus/common/v0.74.0/config/http_config.go) · Prometheus Common passes the configured minimum and maximum TLS versions to Go’s TLS client. The Go runtime, connection settings and peer determine which algorithms a TLS connection uses.

[Go 1.26](https://go.dev/doc/go1.26) enables SecP256r1MLKEM768 and SecP384r1MLKEM1024 by default. The [Go 1.27 release notes](https://go.dev/doc/go1.27), accessed 2026-12-15, say “crypto/tls now supports ML-DSA signatures in TLS 1.3”.
