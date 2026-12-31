---
schema_version: 3
description: Package api is the root of the packages used to access Google Cloud Services.
description_source: https://pkg.go.dev/google.golang.org/api
latest_known_version: v0.319.0
latest_known_version_source: https://proxy.golang.org/google.golang.org/api/@latest
latest_known_version_checked: 2026-12-31
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/google.golang.org/api
id: "google.golang.org/api"
name: "google.golang.org/api"
kind: "package"
ecosystem: "go"
vendor: "googleapis"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The HTTP transport uses a supplied DialTLSContext function when present. The gRPC transport has a separate dial path."
  sources:
    - url: "https://github.com/googleapis/google-api-go-client"
      title: "googleapis/google-api-go-client repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Auto-generated Google APIs for Go."
    - url: https://raw.githubusercontent.com/googleapis/google-api-go-client/630c9a7a1cf641faa51c4fc59c4117752d54ef04/transport/http/dial.go
      title: Google API Go client v0.319.0 HTTP transport
      published: null
      accessed: 2026-12-31
      quote: "trans.DialTLSContext = dialTLSContext"
    - url: https://raw.githubusercontent.com/googleapis/google-api-go-client/v0.319.0/transport/grpc/dial.go
      title: Google API Go client v0.319.0 gRPC transport
      published: null
      accessed: 2026-12-31
      quote: "return dialContext(ctx, endpoint, grpcOpts...)"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go TLS and Google auth."
  sources:
    - url: "https://github.com/googleapis/google-api-go-client"
      title: "googleapis/google-api-go-client repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Auto-generated Google APIs for Go."
summary: "Google’s Go API clients can use HTTP or gRPC. The selected transport determines TLS settings, and the authentication configuration controls request credentials."
last_verified: "2026-12-31"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/googleapis/google-api-go-client
    title: googleapis/google-api-go-client repository description
    published: null
    accessed: '2026-12-03'
    quote: Auto-generated Google APIs for Go.
    id: key-exchange-1
  - url: https://github.com/googleapis/google-api-go-client
    title: googleapis/google-api-go-client repository description
    published: null
    accessed: '2026-12-03'
    quote: Auto-generated Google APIs for Go.
    id: signatures-1
  - id: ga-built
    url: https://raw.githubusercontent.com/googleapis/google-api-go-client/630c9a7a1cf641faa51c4fc59c4117752d54ef04/transport/http/dial.go
    title: google-api-go-client v0.319.0 transport/http/dial.go
    published: null
    accessed: '2026-12-29'
    quote: trans, err := newTransport(ctx, defaultBaseTransport(ctx, clientCertSource, dialTLSContext), settings)
  - id: ga-clone
    url: https://raw.githubusercontent.com/googleapis/google-api-go-client/630c9a7a1cf641faa51c4fc59c4117752d54ef04/transport/http/dial.go
    title: google-api-go-client v0.319.0 transport/http/dial.go
    published: null
    accessed: '2026-12-29'
    quote: trans := clonedTransport(http.DefaultTransport)
  - id: ga-switch
    url: https://raw.githubusercontent.com/googleapis/google-api-go-client/630c9a7a1cf641faa51c4fc59c4117752d54ef04/transport/http/dial.go
    title: google-api-go-client v0.319.0 transport/http/dial.go
    published: null
    accessed: '2026-12-29'
    quote: "if settings.IsNewAuthLibraryEnabled() {\n\t\tclient, err := newClientNewAuth(ctx, nil, settings)"
  - id: module-floor-4
    url: https://raw.githubusercontent.com/googleapis/google-api-go-client/630c9a7a1cf641faa51c4fc59c4117752d54ef04/go.mod
    title: google-api-go-client v0.319.0 go.mod
    published: null
    accessed: '2026-12-29'
    quote: go 1.26.0
  - id: ga-custom
    url: https://raw.githubusercontent.com/googleapis/google-api-go-client/630c9a7a1cf641faa51c4fc59c4117752d54ef04/transport/http/dial.go
    title: google-api-go-client v0.319.0 transport/http/dial.go
    published: null
    accessed: '2026-12-29'
    quote: "if settings.HTTPClient != nil {\n\t\treturn settings.HTTPClient, endpoint, nil"
  - id: ga-cba
    url: https://raw.githubusercontent.com/googleapis/google-api-go-client/630c9a7a1cf641faa51c4fc59c4117752d54ef04/internal/cba.go
    title: google-api-go-client v0.319.0 internal/cba.go
    published: null
    accessed: '2026-12-29'
    quote: "if config.s2aAddress == \"\" {\n\t\treturn config.clientCertSource, nil, config.endpoint, nil"
  - id: ga-dial
    url: https://raw.githubusercontent.com/googleapis/google-api-go-client/630c9a7a1cf641faa51c4fc59c4117752d54ef04/transport/http/dial.go
    title: google-api-go-client v0.319.0 transport/http/dial.go
    published: null
    accessed: '2026-12-29'
    quote: trans.DialTLSContext = dialTLSContext
  - id: ga-version
    url: https://raw.githubusercontent.com/googleapis/google-api-go-client/630c9a7a1cf641faa51c4fc59c4117752d54ef04/go.mod
    title: google-api-go-client v0.319.0 go.mod
    published: null
    accessed: '2026-12-29'
    quote: golang.org/x/net v0.65.0
  - id: ga-protocol
    url: https://raw.githubusercontent.com/googleapis/google-api-go-client/630c9a7a1cf641faa51c4fc59c4117752d54ef04/transport/http/dial.go
    title: google-api-go-client v0.319.0 transport/http/dial.go
    published: null
    accessed: '2026-12-29'
    quote: http2Trans, err := http2.ConfigureTransports(trans)
  - id: ga-h2-dispatch
    url: https://raw.githubusercontent.com/golang/net/58ee280cb858adbec19a82a7ed60523faa49953b/http2/transport_common.go
    title: golang.org/x/net v0.65.0 HTTP/2 transport
    published: null
    accessed: '2026-12-29'
    quote: "func ConfigureTransports(t1 *http.Transport) (*Transport, error) {\n\treturn configureTransports(t1)"
  - id: ga-wrap
    url: https://raw.githubusercontent.com/golang/net/58ee280cb858adbec19a82a7ed60523faa49953b/http2/transport_wrap.go
    title: golang.org/x/net v0.65.0 HTTP/2 transport
    published: null
    accessed: '2026-12-29'
    quote: //go:build go1.27 && !http2legacy
  - id: ga-h2
    url: https://raw.githubusercontent.com/golang/net/58ee280cb858adbec19a82a7ed60523faa49953b/http2/transport_wrap.go
    title: golang.org/x/net v0.65.0 HTTP/2 transport
    published: null
    accessed: '2026-12-29'
    quote: "if t1.TLSClientConfig == nil {\n\t\tt1.TLSClientConfig = &tls.Config{}\n\t}"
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
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: A Google API client connects to a service using HTTPS or gRPC with TLS.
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
        note: Inherits from Go net/http or gRPC TLS.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: api-http-go127
    label: Google API 0.319.0 built-in HTTP transport
    operation: tls
    plane: data
    applies_when: An HTTPS API request uses transport/http.NewClient with IsNewAuthLibraryEnabled false, stock http.DefaultTransport and x/net 0.65.0 without the http2legacy tag. No custom client, proxy, client certificate or S2A dialer is present. The build uses Go 1.27.5 with Go 1.27 main-module defaults, standard non-FIPS settings and a full TLS 1.3 handshake over TCP.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - ga-built
      - ga-clone
      - ga-switch
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: Go offers X25519MLKEM768 alongside P-384. The API server selects the group and can choose a classical exchange.
        basis: primary
        algorithm: X25519MLKEM768
        since_version: null
        source_refs:
          - module-floor-4
          - ga-custom
          - ga-switch
          - ga-built
          - ga-clone
          - ga-cba
          - ga-dial
          - ga-version
          - ga-protocol
          - ga-h2-dispatch
          - ga-wrap
          - ga-h2
          - http-config
          - http-client
          - tls-empty
          - tls-hello
          - tls-selected
          - tls-module
      - role: client
        capability: signatures
        status: pq-opt-in
        note: Go can verify an ML-DSA CertificateVerify signature when the API server uses a matching ML-DSA leaf and private key with a trusted chain. Issuer signatures and application credentials are separate.
        basis: primary
        algorithm: ML-DSA-44, ML-DSA-65 and ML-DSA-87
        since_version: null
        source_refs:
          - module-floor-4
          - ga-custom
          - ga-switch
          - ga-built
          - ga-clone
          - ga-cba
          - ga-dial
          - ga-version
          - ga-protocol
          - ga-h2-dispatch
          - ga-wrap
          - ga-h2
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
        note: This branch clones the standard HTTP transport. gRPC, other authentication libraries, credential exchanges and custom TLS dialers require separate assessments. The default groups apply in this build.
        source_refs:
          - module-floor-4
          - ga-custom
          - ga-switch
          - ga-built
          - ga-clone
          - ga-cba
          - ga-dial
          - ga-version
          - ga-protocol
          - ga-h2-dispatch
          - ga-wrap
          - ga-h2
          - http-config
          - http-client
          - tls-hello
          - tls-selected
      signatures:
        status: complete
        note: This branch clones the standard HTTP transport. gRPC, other authentication libraries, credential exchanges and custom TLS dialers require separate assessments. The peer must supply a compatible signing key and certificate.
        source_refs:
          - module-floor-4
          - ga-custom
          - ga-switch
          - ga-built
          - ga-clone
          - ga-cba
          - ga-dial
          - ga-version
          - ga-protocol
          - ga-h2-dispatch
          - ga-wrap
          - ga-h2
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
        applies_when: An HTTPS API request uses transport/http.NewClient with IsNewAuthLibraryEnabled false, stock http.DefaultTransport and x/net 0.65.0 without the http2legacy tag. No custom client, proxy, client certificate or S2A dialer is present. The build uses Go 1.27.5 with Go 1.27 main-module defaults, standard non-FIPS settings and a full TLS 1.3 handshake over TCP.
        feature: TLS 1.3 hybrid group offer
        source_refs:
          - ga-built
          - ga-clone
          - ga-switch
          - http-config
          - http-client
        selection: selected
        evaluation:
          status: met
          bound_version: 1.27.5
          note: This branch clones the standard HTTP transport. gRPC, other authentication libraries, credential exchanges and custom TLS dialers require separate assessments. The default groups apply in this build.
          source_refs:
            - module-floor-4
            - ga-custom
            - ga-switch
            - ga-built
            - ga-clone
            - ga-cba
            - ga-dial
            - ga-version
            - ga-protocol
            - ga-h2-dispatch
            - ga-wrap
            - ga-h2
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
        applies_when: An HTTPS API request uses transport/http.NewClient with IsNewAuthLibraryEnabled false, stock http.DefaultTransport and x/net 0.65.0 without the http2legacy tag. No custom client, proxy, client certificate or S2A dialer is present. The build uses Go 1.27.5 with Go 1.27 main-module defaults, standard non-FIPS settings and a full TLS 1.3 handshake over TCP.
        feature: TLS 1.3 CertificateVerify verification
        source_refs:
          - ga-built
          - ga-clone
          - ga-switch
          - http-config
          - http-client
        selection: selected
        evaluation:
          status: setup
          bound_version: 1.27.5
          note: This branch clones the standard HTTP transport. gRPC, other authentication libraries, credential exchanges and custom TLS dialers require separate assessments. The peer must supply a compatible signing key and certificate.
          source_refs:
            - module-floor-4
            - ga-custom
            - ga-switch
            - ga-built
            - ga-clone
            - ga-cba
            - ga-dial
            - ga-version
            - ga-protocol
            - ga-h2-dispatch
            - ga-wrap
            - ga-h2
            - http-config
            - http-client
            - tls-schemes
            - tls-proof
            - tls-verifier
dependencies:
  - target: go/cloud.google.com/go/auth
    constraint: v0.24.7
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/cloud.google.com/go/auth/oauth2adapt
    constraint: v0.3.1
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/cloud.google.com/go/compute/metadata
    constraint: v0.10.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/github.com/google/s2a-go
    constraint: v0.1.11
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/github.com/google/uuid
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/github.com/googleapis/enterprise-certificate-proxy
    constraint: v0.3.26
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/github.com/googleapis/gax-go/v2
    constraint: v2.27.1
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/contrib/instrumentation/google.golang.org/grpc/otelgrpc
    constraint: v0.72.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp
    constraint: v0.72.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/golang.org/x/mod
    constraint: v0.44.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.65.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/golang.org/x/oauth2
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/golang.org/x/sync
    constraint: v0.25.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/golang.org/x/time
    constraint: v0.16.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/google.golang.org/genproto/googleapis/bytestream
    constraint: v0.0.0-20261208174415-ec42e8b014cb
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/google.golang.org/genproto/googleapis/rpc
    constraint: v0.0.0-20261208174415-ec42e8b014cb
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/google.golang.org/grpc
    constraint: v1.86.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.12
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
---

Google’s Go API clients can use HTTP or gRPC. The selected transport determines TLS settings, and the authentication configuration controls request credentials.

On 2026-12-15, [the Go module proxy](https://proxy.golang.org/google.golang.org/api/@latest) reported `"Version":"v0.319.0"`.

[Google API Go client v0.319.0 HTTP transport](https://raw.githubusercontent.com/googleapis/google-api-go-client/v0.319.0/transport/http/dial.go), accessed 2026-12-23, explains “If TLSCertificate is available, set TLSClientConfig as well.”
