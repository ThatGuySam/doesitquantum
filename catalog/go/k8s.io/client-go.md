---
schema_version: 3
description: Package clientgo is the official Go client for the Kubernetes API.
description_source: https://pkg.go.dev/k8s.io/client-go
latest_known_version: v0.38.0
latest_known_version_source: https://proxy.golang.org/k8s.io/client-go/@latest
latest_known_version_checked: 2026-12-17
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/k8s.io/client-go
id: "k8s.io/client-go"
name: "k8s.io/client-go"
kind: "package"
ecosystem: "go"
vendor: "kubernetes"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "When TLSConfigFor builds a TLS configuration, it sets TLS 1.2 as the minimum."
  sources:
    - url: "https://github.com/kubernetes/client-go"
      title: "kubernetes/client-go repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Go client for Kubernetes."
    - url: "https://raw.githubusercontent.com/kubernetes/client-go/v0.38.0/transport/transport.go"
      title: "k8s.io/client-go v0.38.0 TLS configuration"
      published: null
      accessed: "2026-12-23"
      quote: "MinVersion:         tls.VersionTLS12,"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go crypto/tls and configured Kubernetes authentication."
  sources:
    - url: "https://github.com/kubernetes/client-go"
      title: "kubernetes/client-go repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Go client for Kubernetes."
summary: "Kubernetes client-go sets TLS 1.2 as the minimum in TLSConfigFor. The key exchange group and authentication algorithm remain unverified."
last_verified: "2026-12-23"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/kubernetes/client-go
    title: kubernetes/client-go repository description
    published: null
    accessed: '2026-12-03'
    quote: Go client for Kubernetes.
    id: key-exchange-1
  - url: https://github.com/kubernetes/client-go
    title: kubernetes/client-go repository description
    published: null
    accessed: '2026-12-03'
    quote: Go client for Kubernetes.
    id: signatures-1
  - url: https://raw.githubusercontent.com/kubernetes/client-go/v0.38.0/transport/transport.go
    title: k8s.io/client-go v0.38.0 TLS configuration
    published: null
    accessed: 2026-12-23
    quote: "MinVersion:         tls.VersionTLS12,"
    id: tls-config
  - id: kc-client
    url: https://raw.githubusercontent.com/kubernetes/client-go/ec0f80aaefc87f1d99cb5a7515f6dba845e17280/rest/transport.go
    title: client-go v0.38.0 rest/transport.go
    published: null
    accessed: '2026-12-29'
    quote: transport, err := TransportFor(config)
  - id: kc-transport
    url: https://raw.githubusercontent.com/kubernetes/client-go/ec0f80aaefc87f1d99cb5a7515f6dba845e17280/rest/transport.go
    title: client-go v0.38.0 rest/transport.go
    published: null
    accessed: '2026-12-29'
    quote: return transport.New(cfg)
  - id: kc-default
    url: https://raw.githubusercontent.com/kubernetes/client-go/ec0f80aaefc87f1d99cb5a7515f6dba845e17280/transport/cache.go
    title: client-go v0.38.0 transport/cache.go
    published: null
    accessed: '2026-12-29'
    quote: "if tlsConfig == nil && config.DialHolder == nil && config.Proxy == nil && connectionPoolSize(config) == 0 {\n\t\treturn http.DefaultTransport, nil"
  - id: kc-http
    url: https://raw.githubusercontent.com/kubernetes/client-go/ec0f80aaefc87f1d99cb5a7515f6dba845e17280/rest/transport.go
    title: client-go v0.38.0 rest/transport.go
    published: null
    accessed: '2026-12-29'
    quote: httpClient = http.DefaultClient
  - id: module-floor-5
    url: https://raw.githubusercontent.com/kubernetes/client-go/ec0f80aaefc87f1d99cb5a7515f6dba845e17280/go.mod
    title: client-go v0.38.0 go.mod
    published: null
    accessed: '2026-12-29'
    quote: go 1.27.0
  - id: kc-custom
    url: https://raw.githubusercontent.com/kubernetes/client-go/ec0f80aaefc87f1d99cb5a7515f6dba845e17280/transport/transport.go
    title: client-go v0.38.0 transport/transport.go
    published: null
    accessed: '2026-12-29'
    quote: "if config.Transport != nil {\n\t\trt = config.Transport\n\t} else {\n\t\trt, err = tlsCache.get(config)"
  - id: kc-config
    url: https://raw.githubusercontent.com/kubernetes/client-go/ec0f80aaefc87f1d99cb5a7515f6dba845e17280/transport/cache.go
    title: client-go v0.38.0 transport/cache.go
    published: null
    accessed: '2026-12-29'
    quote: tlsConfig, err := TLSConfigFor(config)
  - id: kc-noopts
    url: https://raw.githubusercontent.com/kubernetes/client-go/ec0f80aaefc87f1d99cb5a7515f6dba845e17280/transport/transport.go
    title: client-go v0.38.0 transport/transport.go
    published: null
    accessed: '2026-12-29'
    quote: "if !(c.HasCA() || c.HasCertAuth() || c.HasCertCallback() || c.TLS.Insecure || len(c.TLS.ServerName) > 0 || len(c.TLS.NextProtos) > 0) {\n\t\treturn nil, nil"
  - id: http-zero
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/client.go
    title: Go 1.27.5 net/http/client.go
    published: null
    accessed: '2026-12-29'
    quote: var DefaultClient = &Client{}
  - id: http-pass
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/client.go
    title: Go 1.27.5 net/http/client.go
    published: null
    accessed: '2026-12-29'
    quote: "if c.Transport != nil {\n\t\treturn c.Transport\n\t}\n\treturn DefaultTransport"
  - id: http-nil
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/transport.go
    title: Go 1.27.5 net/http/transport.go
    published: null
    accessed: '2026-12-29'
    quote: "TLSClientConfig specifies the TLS configuration to use with\n\t// tls.Client.\n\t// If nil, the default configuration is used."
  - id: kc-godebug
    url: https://raw.githubusercontent.com/kubernetes/client-go/ec0f80aaefc87f1d99cb5a7515f6dba845e17280/go.mod
    title: client-go v0.38.0 go.mod
    published: null
    accessed: '2026-12-29'
    quote: godebug default=go1.27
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
  - id: kc-use
    url: https://raw.githubusercontent.com/kubernetes/client-go/ec0f80aaefc87f1d99cb5a7515f6dba845e17280/transport/cache.go
    title: client-go v0.38.0 transport/cache.go
    published: null
    accessed: '2026-12-29'
    quote: return utilnet.SetTransportDefaults(&http.Transport{
  - id: kc-set
    url: https://raw.githubusercontent.com/kubernetes/client-go/ec0f80aaefc87f1d99cb5a7515f6dba845e17280/transport/cache.go
    title: client-go v0.38.0 transport/cache.go
    published: null
    accessed: '2026-12-29'
    quote: 'TLSClientConfig:     tlsConfig,'
  - id: kc-version
    url: https://raw.githubusercontent.com/kubernetes/client-go/ec0f80aaefc87f1d99cb5a7515f6dba845e17280/transport/transport.go
    title: client-go v0.38.0 transport/transport.go
    published: null
    accessed: '2026-12-29'
    quote: "MinVersion:         tls.VersionTLS12,\n\t\tInsecureSkipVerify: c.TLS.Insecure,\n\t\tServerName:         c.TLS.ServerName,\n\t\tNextProtos:         c.TLS.NextProtos,"
  - id: kc-ca
    url: https://raw.githubusercontent.com/kubernetes/client-go/ec0f80aaefc87f1d99cb5a7515f6dba845e17280/rest/transport.go
    title: client-go v0.38.0 rest/transport.go
    published: null
    accessed: '2026-12-29'
    quote: 'CAData:     c.CAData,'
  - id: kc-cert
    url: https://raw.githubusercontent.com/kubernetes/client-go/ec0f80aaefc87f1d99cb5a7515f6dba845e17280/transport/transport.go
    title: client-go v0.38.0 transport/transport.go
    published: null
    accessed: '2026-12-29'
    quote: tlsConfig.RootCAs = rootCAs
  - id: kc-new
    url: https://raw.githubusercontent.com/kubernetes/client-go/ec0f80aaefc87f1d99cb5a7515f6dba845e17280/transport/cache.go
    title: client-go v0.38.0 transport/cache.go
    published: null
    accessed: '2026-12-29'
    quote: httpTransport := newTransport(config, tlsConfig, dial)
  - id: kc-module
    url: https://raw.githubusercontent.com/kubernetes/client-go/ec0f80aaefc87f1d99cb5a7515f6dba845e17280/go.mod
    title: client-go v0.38.0 go.mod
    published: null
    accessed: '2026-12-29'
    quote: k8s.io/apimachinery v0.38.0
  - id: kc-util
    url: https://raw.githubusercontent.com/kubernetes/apimachinery/5ff9c3d6f6177a64fb60dbd47858e50c3b9b32a9/pkg/util/net/http.go
    title: apimachinery v0.38.0 pkg/util/net/http.go
    published: null
    accessed: '2026-12-29'
    quote: "SetTransportDefaults applies the defaults from http.DefaultTransport\n// for the Proxy, Dial, and TLSHandshakeTimeout fields if unset"
  - id: kc-xnet
    url: https://raw.githubusercontent.com/kubernetes/client-go/ec0f80aaefc87f1d99cb5a7515f6dba845e17280/go.mod
    title: client-go v0.38.0 go.mod
    published: null
    accessed: '2026-12-29'
    quote: golang.org/x/net v0.63.0
  - id: kc-h2-path
    url: https://raw.githubusercontent.com/kubernetes/apimachinery/5ff9c3d6f6177a64fb60dbd47858e50c3b9b32a9/pkg/util/net/http.go
    title: apimachinery v0.38.0 pkg/util/net/http.go
    published: null
    accessed: '2026-12-29'
    quote: t2, err := http2.ConfigureTransports(t)
  - id: kc-h2-dispatch
    url: https://raw.githubusercontent.com/golang/net/e573c118f8a9bddf68306f814cd38dbe11bf7b10/http2/transport_common.go
    title: golang.org/x/net v0.63.0 HTTP/2 transport
    published: null
    accessed: '2026-12-29'
    quote: "func ConfigureTransports(t1 *http.Transport) (*Transport, error) {\n\treturn configureTransports(t1)"
  - id: kc-wrap
    url: https://raw.githubusercontent.com/golang/net/e573c118f8a9bddf68306f814cd38dbe11bf7b10/http2/transport_wrap.go
    title: golang.org/x/net v0.63.0 HTTP/2 transport
    published: null
    accessed: '2026-12-29'
    quote: //go:build go1.27 && !http2legacy
  - id: kc-h2
    url: https://raw.githubusercontent.com/golang/net/e573c118f8a9bddf68306f814cd38dbe11bf7b10/http2/transport_wrap.go
    title: golang.org/x/net v0.63.0 HTTP/2 transport
    published: null
    accessed: '2026-12-29'
    quote: "if t1.TLSClientConfig == nil {\n\t\tt1.TLSClientConfig = &tls.Config{}\n\t}"
  - id: tls-max
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go
    title: Go 1.27.5 crypto/tls/common.go
    published: null
    accessed: '2026-12-29'
    quote: "By default, the maximum version supported by this package is used,\n\t// which is currently TLS 1.3."
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: The Kubernetes API client connects over HTTPS using a configuration built by TLSConfigFor.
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
        note: When TLSConfigFor builds a TLS configuration, it sets TLS 1.2 as the minimum.
        source_refs:
          - key-exchange-1
          - tls-config
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: rest-default-go127
    label: client-go 0.38.0 default HTTPS client
    operation: tls
    plane: data
    applies_when: rest.HTTPClientFor uses the unchanged Go default client for a direct HTTPS API request with system trust, no special TLS or authentication options, transport wrapper, proxy, pool or custom dialer. The build uses Go 1.27.5 with Go 1.27 main-module defaults, standard non-FIPS settings and a full TLS 1.3 handshake over TCP.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - kc-client
      - kc-transport
      - kc-default
      - kc-http
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: Go offers X25519MLKEM768 alongside P-384. The Kubernetes API server selects the group and can choose a classical exchange.
        basis: primary
        algorithm: X25519MLKEM768
        since_version: null
        source_refs:
          - module-floor-5
          - kc-client
          - kc-transport
          - kc-custom
          - kc-config
          - kc-noopts
          - kc-default
          - kc-http
          - http-zero
          - http-pass
          - http-nil
          - kc-godebug
          - http-config
          - http-client
          - tls-empty
          - tls-hello
          - tls-selected
          - tls-module
      - role: client
        capability: signatures
        status: pq-opt-in
        note: Go can verify an ML-DSA CertificateVerify signature when the Kubernetes API server uses a matching ML-DSA leaf and private key with a trusted chain. Issuer signatures and application credentials are separate.
        basis: primary
        algorithm: ML-DSA-44, ML-DSA-65 and ML-DSA-87
        since_version: null
        source_refs:
          - module-floor-5
          - kc-client
          - kc-transport
          - kc-custom
          - kc-config
          - kc-noopts
          - kc-default
          - kc-http
          - http-zero
          - http-pass
          - http-nil
          - kc-godebug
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
        note: When TLSConfigFor returns nil and no specialized transport is needed, client-go returns the standard HTTP transport. The default groups apply in this build.
        source_refs:
          - module-floor-5
          - kc-client
          - kc-transport
          - kc-custom
          - kc-config
          - kc-noopts
          - kc-default
          - kc-http
          - http-zero
          - http-pass
          - http-nil
          - kc-godebug
          - http-config
          - http-client
          - tls-hello
          - tls-selected
      signatures:
        status: complete
        note: When TLSConfigFor returns nil and no specialized transport is needed, client-go returns the standard HTTP transport. The peer must supply a compatible signing key and certificate.
        source_refs:
          - module-floor-5
          - kc-client
          - kc-transport
          - kc-custom
          - kc-config
          - kc-noopts
          - kc-default
          - kc-http
          - http-zero
          - http-pass
          - http-nil
          - kc-godebug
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
        applies_when: rest.HTTPClientFor uses the unchanged Go default client for a direct HTTPS API request with system trust, no special TLS or authentication options, transport wrapper, proxy, pool or custom dialer. The build uses Go 1.27.5 with Go 1.27 main-module defaults, standard non-FIPS settings and a full TLS 1.3 handshake over TCP.
        feature: TLS 1.3 hybrid group offer
        source_refs:
          - kc-client
          - kc-transport
          - kc-default
          - kc-http
          - http-config
          - http-client
        selection: selected
        evaluation:
          status: met
          bound_version: 1.27.5
          note: When TLSConfigFor returns nil and no specialized transport is needed, client-go returns the standard HTTP transport. The default groups apply in this build.
          source_refs:
            - module-floor-5
            - kc-client
            - kc-transport
            - kc-custom
            - kc-config
            - kc-noopts
            - kc-default
            - kc-http
            - http-zero
            - http-pass
            - http-nil
            - kc-godebug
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
        applies_when: rest.HTTPClientFor uses the unchanged Go default client for a direct HTTPS API request with system trust, no special TLS or authentication options, transport wrapper, proxy, pool or custom dialer. The build uses Go 1.27.5 with Go 1.27 main-module defaults, standard non-FIPS settings and a full TLS 1.3 handshake over TCP.
        feature: TLS 1.3 CertificateVerify verification
        source_refs:
          - kc-client
          - kc-transport
          - kc-default
          - kc-http
          - http-config
          - http-client
        selection: selected
        evaluation:
          status: setup
          bound_version: 1.27.5
          note: When TLSConfigFor returns nil and no specialized transport is needed, client-go returns the standard HTTP transport. The peer must supply a compatible signing key and certificate.
          source_refs:
            - module-floor-5
            - kc-client
            - kc-transport
            - kc-custom
            - kc-config
            - kc-noopts
            - kc-default
            - kc-http
            - http-zero
            - http-pass
            - http-nil
            - kc-godebug
            - http-config
            - http-client
            - tls-schemes
            - tls-proof
            - tls-verifier
  - id: rest-ca-go127
    label: client-go 0.38.0 HTTPS client with cluster CA data
    operation: tls
    plane: data
    applies_when: rest.HTTPClientFor uses cluster CA data with certificate verification enabled, apimachinery 0.38.0 and x/net 0.63.0 without the http2legacy tag. No custom transport, dialer, wrapper, proxy or client certificate is supplied. The build uses Go 1.27.5 with Go 1.27 main-module defaults, standard non-FIPS settings and a full TLS 1.3 handshake over TCP.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - kc-client
      - kc-transport
      - kc-config
      - kc-use
      - kc-set
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: Go offers X25519MLKEM768 alongside P-384. The Kubernetes API server selects the group and can choose a classical exchange.
        basis: primary
        algorithm: X25519MLKEM768
        since_version: null
        source_refs:
          - module-floor-5
          - kc-client
          - kc-transport
          - kc-custom
          - kc-config
          - kc-version
          - kc-ca
          - kc-cert
          - kc-new
          - kc-use
          - kc-set
          - kc-module
          - kc-util
          - kc-xnet
          - kc-h2-path
          - kc-h2-dispatch
          - kc-wrap
          - kc-h2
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
        note: Go can verify an ML-DSA CertificateVerify signature when the Kubernetes API server uses a matching ML-DSA leaf and private key with a trusted chain. Issuer signatures and application credentials are separate.
        basis: primary
        algorithm: ML-DSA-44, ML-DSA-65 and ML-DSA-87
        since_version: null
        source_refs:
          - module-floor-5
          - kc-client
          - kc-transport
          - kc-custom
          - kc-config
          - kc-version
          - kc-ca
          - kc-cert
          - kc-new
          - kc-use
          - kc-set
          - kc-module
          - kc-util
          - kc-xnet
          - kc-h2-path
          - kc-h2-dispatch
          - kc-wrap
          - kc-h2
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
        note: TLSConfigFor sets a TLS 1.2 minimum and loads the cluster CA. The transport still allows TLS 1.3 and leaves group selection to Go. The default groups apply in this build.
        source_refs:
          - module-floor-5
          - kc-client
          - kc-transport
          - kc-custom
          - kc-config
          - kc-version
          - kc-ca
          - kc-cert
          - kc-new
          - kc-use
          - kc-set
          - kc-module
          - kc-util
          - kc-xnet
          - kc-h2-path
          - kc-h2-dispatch
          - kc-wrap
          - kc-h2
          - tls-max
          - http-config
          - http-client
          - tls-hello
          - tls-selected
      signatures:
        status: complete
        note: TLSConfigFor sets a TLS 1.2 minimum and loads the cluster CA. The transport still allows TLS 1.3 and leaves group selection to Go. The peer must supply a compatible signing key and certificate.
        source_refs:
          - module-floor-5
          - kc-client
          - kc-transport
          - kc-custom
          - kc-config
          - kc-version
          - kc-ca
          - kc-cert
          - kc-new
          - kc-use
          - kc-set
          - kc-module
          - kc-util
          - kc-xnet
          - kc-h2-path
          - kc-h2-dispatch
          - kc-wrap
          - kc-h2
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
        applies_when: rest.HTTPClientFor uses cluster CA data with certificate verification enabled, apimachinery 0.38.0 and x/net 0.63.0 without the http2legacy tag. No custom transport, dialer, wrapper, proxy or client certificate is supplied. The build uses Go 1.27.5 with Go 1.27 main-module defaults, standard non-FIPS settings and a full TLS 1.3 handshake over TCP.
        feature: TLS 1.3 hybrid group offer
        source_refs:
          - kc-client
          - kc-transport
          - kc-config
          - kc-use
          - kc-set
          - http-config
          - http-client
        selection: selected
        evaluation:
          status: met
          bound_version: 1.27.5
          note: TLSConfigFor sets a TLS 1.2 minimum and loads the cluster CA. The transport still allows TLS 1.3 and leaves group selection to Go. The default groups apply in this build.
          source_refs:
            - module-floor-5
            - kc-client
            - kc-transport
            - kc-custom
            - kc-config
            - kc-version
            - kc-ca
            - kc-cert
            - kc-new
            - kc-use
            - kc-set
            - kc-module
            - kc-util
            - kc-xnet
            - kc-h2-path
            - kc-h2-dispatch
            - kc-wrap
            - kc-h2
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
        applies_when: rest.HTTPClientFor uses cluster CA data with certificate verification enabled, apimachinery 0.38.0 and x/net 0.63.0 without the http2legacy tag. No custom transport, dialer, wrapper, proxy or client certificate is supplied. The build uses Go 1.27.5 with Go 1.27 main-module defaults, standard non-FIPS settings and a full TLS 1.3 handshake over TCP.
        feature: TLS 1.3 CertificateVerify verification
        source_refs:
          - kc-client
          - kc-transport
          - kc-config
          - kc-use
          - kc-set
          - http-config
          - http-client
        selection: selected
        evaluation:
          status: setup
          bound_version: 1.27.5
          note: TLSConfigFor sets a TLS 1.2 minimum and loads the cluster CA. The transport still allows TLS 1.3 and leaves group selection to Go. The peer must supply a compatible signing key and certificate.
          source_refs:
            - module-floor-5
            - kc-client
            - kc-transport
            - kc-custom
            - kc-config
            - kc-version
            - kc-ca
            - kc-cert
            - kc-new
            - kc-use
            - kc-set
            - kc-module
            - kc-util
            - kc-xnet
            - kc-h2-path
            - kc-h2-dispatch
            - kc-wrap
            - kc-h2
            - tls-max
            - http-config
            - http-client
            - tls-schemes
            - tls-proof
            - tls-verifier
dependencies:
  - target: go/github.com/go-logr/logr
    constraint: v1.4.4
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/google/gnostic-models
    constraint: v0.7.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/google/uuid
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/gorilla/websocket
    constraint: v1.5.4-0.20250319132907-e064f32e3674
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/munnerz/goautoneg
    constraint: v0.0.0-20191010083416-a7dc8b61c822
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/onsi/gomega
    constraint: v1.44.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/peterbourgon/diskv/v3
    constraint: v3.0.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/spf13/pflag
    constraint: v1.0.10
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/go.uber.org/goleak
    constraint: v1.3.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.63.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/golang.org/x/oauth2
    constraint: v0.37.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/golang.org/x/term
    constraint: v0.48.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/golang.org/x/time
    constraint: v0.16.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.12
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/gopkg.in/evanphx/json-patch.v4
    constraint: v4.13.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/api
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/apimachinery
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/klog/v2
    constraint: v2.140.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/ktesting
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/kube-openapi
    constraint: v0.0.0-20261014044854-ca3452a79603
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/streaming
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/k8s.io/utils
    constraint: v0.0.0-20260626114624-be93311217bd
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/sigs.k8s.io/json
    constraint: v0.0.0-20250730193827-2d320260d730
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/sigs.k8s.io/randfill
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/sigs.k8s.io/structured-merge-diff/v7
    constraint: v7.0.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
  - target: go/sigs.k8s.io/yaml
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/client-go/@v/v0.38.0.mod
    basis: declared
---

Kubernetes client-go sets TLS 1.2 as the minimum in TLSConfigFor. The key exchange group and authentication algorithm remain unverified.

[k8s.io/client-go v0.38.0 TLS configuration](https://raw.githubusercontent.com/kubernetes/client-go/v0.38.0/transport/transport.go) · When TLSConfigFor builds a TLS configuration, it sets TLS 1.2 as the minimum. The Go runtime, connection settings and peer determine which algorithms a TLS connection uses.

[Go 1.26](https://go.dev/doc/go1.26) enables SecP256r1MLKEM768 and SecP384r1MLKEM1024 by default. The [Go 1.27 release notes](https://go.dev/doc/go1.27), accessed 2026-12-15, say “crypto/tls now supports ML-DSA signatures in TLS 1.3”.

The [Kubernetes 1.38 release notes](https://raw.githubusercontent.com/kubernetes/kubernetes/v1.38.0/CHANGELOG/CHANGELOG-1.38.md), accessed 2026-12-23, say “Client-go: add support for ML-DSA keys from the crypto/mldsa package of Go 1.27”. The [v0.38.0 key utilities](https://raw.githubusercontent.com/kubernetes/client-go/v0.38.0/util/keyutil/key.go) read ML-DSA public and private keys. The TLS signature still depends on the configured certificates and peer.
