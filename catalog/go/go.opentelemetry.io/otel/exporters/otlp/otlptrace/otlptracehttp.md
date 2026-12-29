---
schema_version: 3
description: Package otlptracehttp provides an OTLP span exporter using HTTP with protobuf or JSON payloads.
description_source: https://pkg.go.dev/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp
latest_known_version: v1.48.0
latest_known_version_source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The OTLP HTTP trace exporter can pass configured TLS settings to its HTTP transport.
aliases: []
registry: go/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp
id: go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp
name: go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp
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
summary: The OTLP HTTP trace exporter can pass configured TLS settings to its HTTP transport.
last_verified: 2026-12-19
confidence: unverified
upstream_url: https://github.com/open-telemetry/opentelemetry-go
dependencies:
  - target: go/github.com/cenkalti/backoff/v7
    constraint: v7.0.3
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@v/v1.48.0.mod
    basis: declared
  - target: go/github.com/go-logr/logr
    constraint: v1.4.4
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@v/v1.48.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/exporters/otlp/otlptrace
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/metric
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/sdk
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/sdk/metric
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/trace
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/proto/otlp
    constraint: v1.11.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@v/v1.48.0.mod
    basis: declared
  - target: go/google.golang.org/grpc
    constraint: v1.85.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@v/v1.48.0.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.12
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@v/v1.48.0.mod
    basis: declared
statement_hosts:
  - raw.githubusercontent.com/open-telemetry
statements:
  - url: https://raw.githubusercontent.com/open-telemetry/opentelemetry-go/v1.48.0/exporters/otlp/otlptrace/otlptracehttp/client.go
    title: OpenTelemetry Go v1.48.0 HTTP trace client TLS configuration
    publisher: OpenTelemetry
    kind: documentation
    published: null
    accessed: 2026-12-19
    quote: "clonedTransport.TLSClientConfig = cfg.Traces.TLSCfg"
headline_scope: tls
scopes:
  - id: tls
    label: OTLP HTTP trace export
    operation: tls
    plane: data
    applies_when: An application sends traces using the OTLP HTTP exporter.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - ot-url
      - ot-client
      - ot-https
      - ot-clone
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs:
          - ot-url
          - ot-client
          - ot-https
          - ot-clone
        note: An insecure endpoint, a supplied HTTP client or a TLS configuration can change the exporter’s transport. The effective Go build is unspecified.
      - role: client
        capability: signatures
        status: unknown
        source_refs:
          - ot-url
          - ot-client
          - ot-https
          - ot-clone
        note: An insecure endpoint, a supplied HTTP client or a TLS configuration can change the exporter’s transport. The effective Go build is unspecified.
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: otlp-https-go127
    label: OTLP HTTP exporter 1.48.0 built-in HTTPS transport
    operation: tls
    plane: data
    applies_when: The trace exporter uses its own HTTP transport for a direct HTTPS request to a trusted collector. No HTTP client, proxy, TLS configuration or insecure option overrides it. The build uses Go 1.27.5 with Go 1.27 main-module defaults, standard non-FIPS settings and a full TLS 1.3 handshake over TCP.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - ot-url
      - ot-new
      - ot-transport
      - ot-select
      - ot-send
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: Go offers X25519MLKEM768 alongside P-384. The collector selects the group and can choose a classical exchange.
        basis: primary
        algorithm: X25519MLKEM768
        since_version: null
        source_refs:
          - module-floor-3
          - ot-url
          - ot-new
          - ot-transport
          - ot-select
          - ot-override
          - ot-send
          - ot-https
          - ot-client
          - http-nil
          - http-client
          - tls-empty
          - tls-hello
          - tls-selected
          - tls-module
      - role: client
        capability: signatures
        status: pq-opt-in
        note: Go can verify an ML-DSA CertificateVerify signature when the collector uses a matching ML-DSA leaf and private key with a trusted chain. Issuer signatures and application credentials are separate.
        basis: primary
        algorithm: ML-DSA-44, ML-DSA-65 and ML-DSA-87
        since_version: null
        source_refs:
          - module-floor-3
          - ot-url
          - ot-new
          - ot-transport
          - ot-select
          - ot-override
          - ot-send
          - ot-https
          - ot-client
          - http-nil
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
        note: The exporter constructs an HTTP transport with no TLSClientConfig and submits requests through it. A caller-supplied HTTP client takes precedence. The default groups apply in this build.
        source_refs:
          - module-floor-3
          - ot-url
          - ot-new
          - ot-transport
          - ot-select
          - ot-override
          - ot-send
          - ot-https
          - ot-client
          - http-nil
          - http-client
          - tls-hello
          - tls-selected
      signatures:
        status: complete
        note: The exporter constructs an HTTP transport with no TLSClientConfig and submits requests through it. A caller-supplied HTTP client takes precedence. The peer must supply a compatible signing key and certificate.
        source_refs:
          - module-floor-3
          - ot-url
          - ot-new
          - ot-transport
          - ot-select
          - ot-override
          - ot-send
          - ot-https
          - ot-client
          - http-nil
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
        applies_when: The trace exporter uses its own HTTP transport for a direct HTTPS request to a trusted collector. No HTTP client, proxy, TLS configuration or insecure option overrides it. The build uses Go 1.27.5 with Go 1.27 main-module defaults, standard non-FIPS settings and a full TLS 1.3 handshake over TCP.
        feature: TLS 1.3 hybrid group offer
        source_refs:
          - ot-url
          - ot-new
          - ot-transport
          - ot-select
          - ot-send
          - http-nil
          - http-client
        selection: selected
        evaluation:
          status: met
          bound_version: 1.27.5
          note: The exporter constructs an HTTP transport with no TLSClientConfig and submits requests through it. A caller-supplied HTTP client takes precedence. The default groups apply in this build.
          source_refs:
            - module-floor-3
            - ot-url
            - ot-new
            - ot-transport
            - ot-select
            - ot-override
            - ot-send
            - ot-https
            - ot-client
            - http-nil
            - http-client
            - tls-hello
            - tls-selected
      - id: go-verification
        role: client
        capability: signatures
        group: go-tls
        target: go/net/http
        version_constraint: Go 1.27.5
        applies_when: The trace exporter uses its own HTTP transport for a direct HTTPS request to a trusted collector. No HTTP client, proxy, TLS configuration or insecure option overrides it. The build uses Go 1.27.5 with Go 1.27 main-module defaults, standard non-FIPS settings and a full TLS 1.3 handshake over TCP.
        feature: TLS 1.3 CertificateVerify verification
        source_refs:
          - ot-url
          - ot-new
          - ot-transport
          - ot-select
          - ot-send
          - http-nil
          - http-client
        selection: selected
        evaluation:
          status: setup
          bound_version: 1.27.5
          note: The exporter constructs an HTTP transport with no TLSClientConfig and submits requests through it. A caller-supplied HTTP client takes precedence. The peer must supply a compatible signing key and certificate.
          source_refs:
            - module-floor-3
            - ot-url
            - ot-new
            - ot-transport
            - ot-select
            - ot-override
            - ot-send
            - ot-https
            - ot-client
            - http-nil
            - http-client
            - tls-schemes
            - tls-proof
            - tls-verifier
scope_sources:
  - id: ot-url
    url: https://raw.githubusercontent.com/open-telemetry/opentelemetry-go/5c813623d675a4e05a21b0c3497b595681dc2de1/exporters/otlp/otlptrace/otlptracehttp/doc.go
    title: opentelemetry-go v1.48.0 doc.go
    published: null
    accessed: '2026-12-29'
    quote: By default the telemetry is sent to https://localhost:4318/v1/traces.
  - id: ot-client
    url: https://raw.githubusercontent.com/open-telemetry/opentelemetry-go/5c813623d675a4e05a21b0c3497b595681dc2de1/exporters/otlp/otlptrace/otlptracehttp/options.go
    title: opentelemetry-go v1.48.0 options.go
    published: null
    accessed: '2026-12-29'
    quote: Timeout and all other fields of the passed [http.Client] are left intact.
  - id: ot-https
    url: https://raw.githubusercontent.com/open-telemetry/opentelemetry-go/5c813623d675a4e05a21b0c3497b595681dc2de1/exporters/otlp/otlptrace/otlptracehttp/client.go
    title: opentelemetry-go v1.48.0 client.go
    published: null
    accessed: '2026-12-29'
    quote: "if c.cfg.Insecure {\n\t\treturn \"http\"\n\t}\n\treturn \"https\""
  - id: ot-clone
    url: https://raw.githubusercontent.com/open-telemetry/opentelemetry-go/5c813623d675a4e05a21b0c3497b595681dc2de1/exporters/otlp/otlptrace/otlptracehttp/client.go
    title: opentelemetry-go v1.48.0 client.go
    published: null
    accessed: '2026-12-29'
    quote: clonedTransport.TLSClientConfig = cfg.Traces.TLSCfg
  - id: ot-new
    url: https://raw.githubusercontent.com/open-telemetry/opentelemetry-go/5c813623d675a4e05a21b0c3497b595681dc2de1/exporters/otlp/otlptrace/otlptracehttp/exporter.go
    title: opentelemetry-go v1.48.0 exporter.go
    published: null
    accessed: '2026-12-29'
    quote: return otlptrace.New(ctx, NewClient(opts...))
  - id: ot-transport
    url: https://raw.githubusercontent.com/open-telemetry/opentelemetry-go/5c813623d675a4e05a21b0c3497b595681dc2de1/exporters/otlp/otlptrace/otlptracehttp/client.go
    title: opentelemetry-go v1.48.0 client.go
    published: null
    accessed: '2026-12-29'
    quote: var ourTransport = &http.Transport{
  - id: ot-select
    url: https://raw.githubusercontent.com/open-telemetry/opentelemetry-go/5c813623d675a4e05a21b0c3497b595681dc2de1/exporters/otlp/otlptrace/otlptracehttp/client.go
    title: opentelemetry-go v1.48.0 client.go
    published: null
    accessed: '2026-12-29'
    quote: "httpClient = &http.Client{\n\t\t\tTransport: ourTransport,"
  - id: ot-send
    url: https://raw.githubusercontent.com/open-telemetry/opentelemetry-go/5c813623d675a4e05a21b0c3497b595681dc2de1/exporters/otlp/otlptrace/otlptracehttp/client.go
    title: opentelemetry-go v1.48.0 client.go
    published: null
    accessed: '2026-12-29'
    quote: resp, err := c.client.Do(request.Request)
  - id: module-floor-3
    url: https://raw.githubusercontent.com/open-telemetry/opentelemetry-go/5c813623d675a4e05a21b0c3497b595681dc2de1/exporters/otlp/otlptrace/otlptracehttp/go.mod
    title: opentelemetry-go v1.48.0 go.mod
    published: null
    accessed: '2026-12-29'
    quote: go 1.26.0
  - id: ot-override
    url: https://raw.githubusercontent.com/open-telemetry/opentelemetry-go/5c813623d675a4e05a21b0c3497b595681dc2de1/exporters/otlp/otlptrace/otlptracehttp/client.go
    title: opentelemetry-go v1.48.0 client.go
    published: null
    accessed: '2026-12-29'
    quote: if cfg.Traces.TLSCfg != nil || cfg.Traces.Proxy != nil {
  - id: http-nil
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/transport.go
    title: Go 1.27.5 net/http/transport.go
    published: null
    accessed: '2026-12-29'
    quote: "TLSClientConfig specifies the TLS configuration to use with\n\t// tls.Client.\n\t// If nil, the default configuration is used."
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
---

The OTLP HTTP trace exporter can pass configured TLS settings to its HTTP transport.

## Official statements

- [OpenTelemetry Go v1.48.0 HTTP trace client TLS configuration](<https://raw.githubusercontent.com/open-telemetry/opentelemetry-go/v1.48.0/exporters/otlp/otlptrace/otlptracehttp/client.go>) · read 2026-12-19
