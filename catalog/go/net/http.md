---
schema_version: 3
description: The Go standard library HTTP transport uses crypto/tls for HTTPS on the default TLS connection path.
description_source: https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/transport.go
latest_known_version: 1.27.5
latest_known_version_source: https://go.dev/dl/?mode=json
latest_known_version_checked: 2026-12-29
status_changed: '2026-12-29'
applicability:
  value: applicable
  reason_code: direct
  reason: The Go standard library HTTP transport uses crypto/tls for HTTPS on the default TLS connection path.
aliases: []
registry: go/net/http
id: net/http
name: Go standard HTTP transport
kind: package
ecosystem: go
vendor: Go project
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: pq-default
  algorithm: X25519Kyber768Draft00, then X25519MLKEM768
  note: Go 1.27.5 DefaultTransport offers X25519MLKEM768 and P-384 key shares in TLS 1.3. The server selects the group. Module compatibility, GODEBUG and custom TLS settings can change the offer. Go 1.23 used draft Kyber and Go 1.24 switched to ML-KEM.
  since_version: '1.23'
  sources:
    - url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/transport.go
      title: Go standard HTTP transport upstream source
      published: null
      accessed: '2026-12-10'
      quote: tls.Client(plainConn, cfg)
    - url: https://go.dev/doc/go1.26
      title: Go 1.26 release notes on TLS defaults
      published: null
      accessed: '2026-12-27'
      quote: The hybrid SecP256r1MLKEM768 and SecP384r1MLKEM1024 post-quantum key exchanges are now enabled by default.
    - id: http-default
      url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/transport.go
      title: Go 1.27.5 net/http/transport.go
      published: null
      accessed: '2026-12-29'
      quote: "DefaultTransport is the default implementation of [Transport] and is\n// used by [DefaultClient]."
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
    - id: tls-history
      url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go
      title: Go 1.27.5 crypto/tls/common.go
      published: null
      accessed: '2026-12-29'
      quote: "From Go 1.24, the default includes the [X25519MLKEM768] hybrid\n\t// post-quantum key exchange. To disable it, set CurvePreferences explicitly\n\t// or use the GODEBUG=tlsmlkem=0 environment variable."
    - id: tls-module
      url: https://raw.githubusercontent.com/golang/go/go1.27.5/doc/godebug.md
      title: Go 1.27.5 doc/godebug.md
      published: null
      accessed: '2026-12-29'
      quote: "the defaults for the Go toolchain used to build the program,\namended to match the Go version listed in `go.mod`,"
    - id: tls-compat
      url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/internal/godebugs/table.go
      title: Go 1.27.5 internal/godebugs/table.go
      published: null
      accessed: '2026-12-29'
      quote: '{Name: "tlsmlkem", Package: "crypto/tls", Changed: 24, Old: "0", Opaque: true}'
    - id: http-go123
      url: https://raw.githubusercontent.com/golang/go/go1.23.0/src/net/http/transport.go
      title: Go 1.23.0 net/http/transport.go
      published: null
      accessed: '2026-12-29'
      quote: tlsConn := tls.Client(plainConn, cfg)
    - id: tls-go123
      url: https://raw.githubusercontent.com/golang/go/go1.23.0/src/crypto/tls/common.go
      title: Go 1.23.0 crypto/tls/common.go
      published: null
      accessed: '2026-12-29'
      quote: "From Go 1.23, the default includes the X25519Kyber768Draft00 hybrid\n\t// post-quantum key exchange."
    - id: http-go124
      url: https://raw.githubusercontent.com/golang/go/go1.24.0/src/net/http/transport.go
      title: Go 1.24.0 net/http/transport.go
      published: null
      accessed: '2026-12-29'
      quote: tlsConn := tls.Client(plainConn, cfg)
    - id: tls-go124
      url: https://raw.githubusercontent.com/golang/go/go1.24.0/src/crypto/tls/defaults.go
      title: Go 1.24.0 crypto/tls/defaults.go
      published: null
      accessed: '2026-12-29'
      quote: return []CurveID{X25519MLKEM768, X25519, CurveP256, CurveP384, CurveP521}
signatures:
  status: pq-opt-in
  algorithm: ML-DSA-44, ML-DSA-65 and ML-DSA-87
  note: A stock HTTPS client can verify TLS 1.3 CertificateVerify when the server uses a trusted certificate path with an ML-DSA leaf public key and matching private key. Go 1.27.5 omits ML-DSA from signature_algorithms_cert, the separate list for certificate signatures.
  since_version: '1.27'
  sources:
    - url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/transport.go
      title: Go standard HTTP transport upstream source
      published: null
      accessed: '2026-12-10'
      quote: tls.Client(plainConn, cfg)
    - url: https://go.dev/doc/go1.27
      title: Go 1.27 release notes on TLS signatures
      published: null
      accessed: '2026-12-27'
      quote: crypto/tls now supports ML-DSA signatures in TLS 1.3
    - id: http-go127
      url: https://raw.githubusercontent.com/golang/go/go1.27.0/src/net/http/transport.go
      title: Go 1.27.0 net/http/transport.go
      published: null
      accessed: '2026-12-29'
      quote: tlsConn := tls.Client(plainConn, cfg)
    - id: tls-go127
      url: https://raw.githubusercontent.com/golang/go/go1.27.0/src/crypto/tls/common.go
      title: Go 1.27.0 crypto/tls/common.go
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
    - id: tls-auth
      url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/auth.go
      title: Go 1.27.5 crypto/tls/auth.go
      published: null
      accessed: '2026-12-29'
      quote: "case MLDSA44, MLDSA65, MLDSA87:\n\t\tsigType = signatureMLDSA"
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
    - id: tls-leaf
      url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go
      title: Go 1.27.5 crypto/tls/common.go
      published: null
      accessed: '2026-12-29'
      quote: "This must implement [crypto.Signer] with an RSA, ECDSA, Ed25519\n\t// (TLS 1.2+), or ML-DSA (TLS 1.3) PublicKey."
    - id: tls-control
      url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go
      title: Go 1.27.5 crypto/tls/common.go
      published: null
      accessed: '2026-12-29'
      quote: "Server configurations must set one of Certificates, GetCertificate or\n\t// GetConfigForClient. Clients doing client-authentication may set either\n\t// Certificates or GetClientCertificate."
    - id: tls-roots
      url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go
      title: Go 1.27.5 crypto/tls/common.go
      published: null
      accessed: '2026-12-29'
      quote: If RootCAs is nil, TLS uses the host's root CA set.
    - id: tls-chain
      url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go
      title: Go 1.27.5 crypto/tls/common.go
      published: null
      accessed: '2026-12-29'
      quote: Omit ML-DSA from signature_algorithms_cert in Go 1.27
  requires:
    - setting
summary: Go 1.27.5 offers hybrid key exchange on default HTTPS connections. TLS 1.3 authentication can use ML-DSA when the server has a compatible certificate and key.
last_verified: '2026-12-29'
confidence: primary
dependencies:
  - target: go/crypto/tls
    basis: declared
    phase: runtime
    usage: possible
    constraint: Go 1.27.5 default Transport TLS path
    source: https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/transport.go
headline_scope: https-client
scopes:
  - id: https-client
    label: Default HTTPS client
    operation: tls
    plane: data
    applies_when: A new direct HTTPS connection over TCP uses Go 1.27.5 DefaultTransport with stock Go 1.27 defaults, no custom TLS dialer and a full TLS 1.3 handshake.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - http-client
      - http-nil
    claims:
      - role: client
        capability: key_exchange
        note: Go 1.27.5 DefaultTransport offers X25519MLKEM768 and P-384 key shares in TLS 1.3. The server selects the group. Module compatibility, GODEBUG and custom TLS settings can change the offer. Go 1.23 used draft Kyber and Go 1.24 switched to ML-KEM.
        basis: primary
        source_refs:
          - http-default
          - http-nil
          - http-client
          - tls-hello
          - tls-selected
          - tls-history
          - tls-module
          - tls-compat
          - http-go123
          - tls-go123
          - http-go124
          - tls-go124
        status: pq-default
        algorithm: X25519Kyber768Draft00, then X25519MLKEM768
        since_version: '1.23'
      - role: client
        capability: signatures
        note: A stock HTTPS client can verify TLS 1.3 CertificateVerify when the server uses a trusted certificate path with an ML-DSA leaf public key and matching private key. Go 1.27.5 omits ML-DSA from signature_algorithms_cert, the separate list for certificate signatures.
        basis: primary
        source_refs:
          - http-client
          - http-nil
          - http-go127
          - tls-go127
          - tls-client-signatures
          - tls-schemes
          - tls-auth
          - tls-proof
          - tls-verifier
          - tls-leaf
          - tls-control
          - tls-roots
          - tls-chain
        status: pq-opt-in
        algorithm: ML-DSA-44, ML-DSA-65 and ML-DSA-87
        since_version: '1.27'
    requirements:
      - id: https-client-kex
        role: client
        capability: key_exchange
        target: go/crypto/tls
        group: stdlib-tls
        version_constraint: Go 1.27.5
        applies_when: A new direct HTTPS connection over TCP uses Go 1.27.5 DefaultTransport with stock Go 1.27 defaults, no custom TLS dialer and a full TLS 1.3 handshake.
        feature: TLS 1.3 hybrid key exchange
        source_refs:
          - http-client
          - http-nil
        selection: selected
        evaluation:
          status: met
          bound_version: 1.27.5
          note: Go 1.27.5 DefaultTransport offers X25519MLKEM768 and P-384 key shares in TLS 1.3. The server selects the group. Module compatibility, GODEBUG and custom TLS settings can change the offer. Go 1.23 used draft Kyber and Go 1.24 switched to ML-KEM.
          source_refs:
            - http-client
            - http-nil
            - tls-hello
            - tls-selected
      - id: https-client-auth
        role: client
        capability: signatures
        target: go/crypto/tls
        group: stdlib-tls
        version_constraint: Go 1.27.5
        applies_when: A new direct HTTPS connection over TCP uses Go 1.27.5 DefaultTransport with stock Go 1.27 defaults, no custom TLS dialer and a full TLS 1.3 handshake.
        feature: TLS 1.3 ML-DSA CertificateVerify
        source_refs:
          - http-client
          - http-nil
        selection: selected
        evaluation:
          status: setup
          bound_version: 1.27.5
          note: A stock HTTPS client can verify TLS 1.3 CertificateVerify when the server uses a trusted certificate path with an ML-DSA leaf public key and matching private key. Go 1.27.5 omits ML-DSA from signature_algorithms_cert, the separate list for certificate signatures.
          source_refs:
            - http-client
            - http-nil
            - tls-schemes
            - tls-proof
            - tls-leaf
    dependency_review:
      key_exchange:
        status: complete
        note: This HTTPS path uses crypto/tls from the same Go 1.27.5 toolchain.
        source_refs:
          - http-client
          - http-nil
          - tls-hello
          - tls-selected
      signatures:
        status: complete
        note: This HTTPS path uses crypto/tls from the same Go 1.27.5 toolchain.
        source_refs:
          - http-client
          - http-nil
          - tls-schemes
          - tls-proof
          - tls-leaf
  - id: https-listener
    label: HTTPS listener
    operation: tls
    plane: data
    applies_when: Go 1.27.5 Server.ServeTLS uses a full, non-resumed TLS 1.3 handshake over TCP with stock Go 1.27 defaults and a configured server certificate.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - serve-listener
      - serve-config
    claims:
      - role: server
        capability: key_exchange
        note: ServeTLS prefers a mutually supported post-quantum group. A client offering only classical groups can negotiate a classical exchange.
        basis: primary
        source_refs:
          - serve-config
          - serve-listener
          - serve-group
          - serve-mutual
          - tls-history
          - tls-more
          - serve-go123
          - tls-go123
        status: pq-default
        algorithm: X25519Kyber768Draft00, then X25519MLKEM768
        since_version: '1.23'
      - role: server
        capability: signatures
        note: Configure a server certificate with an ML-DSA leaf public key and matching private key. The client must offer the matching TLS 1.3 signature scheme and trust the certificate path. This covers the server’s CertificateVerify signature.
        basis: primary
        source_refs:
          - serve-setup
          - serve-listener
          - serve-signature
          - serve-proof
          - tls-leaf
          - tls-control
          - tls-auth
          - tls-chain
          - serve-go127
          - tls-go127
          - serve-resume
        status: pq-opt-in
        algorithm: ML-DSA-44, ML-DSA-65 and ML-DSA-87
        since_version: '1.27'
    requirements:
      - id: https-listener-kex
        role: server
        capability: key_exchange
        target: go/crypto/tls
        group: stdlib-tls
        version_constraint: Go 1.27.5
        applies_when: Go 1.27.5 Server.ServeTLS uses a full, non-resumed TLS 1.3 handshake over TCP with stock Go 1.27 defaults and a configured server certificate.
        feature: TLS 1.3 hybrid key exchange
        source_refs:
          - serve-listener
          - serve-config
          - serve-resume
        selection: selected
        evaluation:
          status: met
          bound_version: 1.27.5
          note: ServeTLS prefers a mutually supported post-quantum group. A client offering only classical groups can negotiate a classical exchange.
          source_refs:
            - serve-listener
            - serve-config
            - serve-group
            - serve-mutual
      - id: https-listener-auth
        role: server
        capability: signatures
        target: go/crypto/tls
        group: stdlib-tls
        version_constraint: Go 1.27.5
        applies_when: Go 1.27.5 Server.ServeTLS uses a full, non-resumed TLS 1.3 handshake over TCP with stock Go 1.27 defaults and a configured server certificate.
        feature: TLS 1.3 ML-DSA CertificateVerify
        source_refs:
          - serve-listener
          - serve-config
          - serve-resume
        selection: selected
        evaluation:
          status: setup
          bound_version: 1.27.5
          note: Configure a server certificate with an ML-DSA leaf public key and matching private key. The client must offer the matching TLS 1.3 signature scheme and trust the certificate path. This covers the server’s CertificateVerify signature.
          source_refs:
            - serve-listener
            - serve-config
            - serve-signature
            - serve-proof
            - tls-leaf
    dependency_review:
      key_exchange:
        status: complete
        note: This HTTPS path uses crypto/tls from the same Go 1.27.5 toolchain.
        source_refs:
          - serve-listener
          - serve-config
          - serve-group
          - serve-mutual
      signatures:
        status: complete
        note: This HTTPS path uses crypto/tls from the same Go 1.27.5 toolchain.
        source_refs:
          - serve-listener
          - serve-config
          - serve-signature
          - serve-proof
          - tls-leaf
scope_sources:
  - id: serve-config
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/server.go
    title: Go 1.27.5 net/http/server.go
    published: null
    accessed: '2026-12-29'
    quote: config := cloneTLSConfig(s.TLSConfig)
  - id: serve-listener
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/server.go
    title: Go 1.27.5 net/http/server.go
    published: null
    accessed: '2026-12-29'
    quote: "tlsListener := tls.NewListener(l, config)\n\treturn s.Serve(tlsListener)"
  - id: serve-group
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/handshake_server_tls13.go
    title: Go 1.27.5 crypto/tls/handshake_server_tls13.go
    published: null
    accessed: '2026-12-29'
    quote: First, if a post-quantum key exchange is available, use one.
  - id: serve-mutual
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/handshake_server_tls13.go
    title: Go 1.27.5 crypto/tls/handshake_server_tls13.go
    published: null
    accessed: '2026-12-29'
    quote: return !slices.Contains(hs.clientHello.supportedCurves, group)
  - id: tls-more
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go
    title: Go 1.27.5 crypto/tls/common.go
    published: null
    accessed: '2026-12-29'
    quote: "From Go 1.26, the default includes the [SecP256r1MLKEM768] and\n\t// [SecP384r1MLKEM1024] hybrid post-quantum key exchanges, too."
  - id: serve-go123
    url: https://raw.githubusercontent.com/golang/go/go1.23.0/src/net/http/server.go
    title: Go 1.23.0 net/http/server.go
    published: null
    accessed: '2026-12-29'
    quote: tlsListener := tls.NewListener(l, config)
  - id: serve-setup
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/server.go
    title: Go 1.27.5 net/http/server.go
    published: null
    accessed: '2026-12-29'
    quote: config.Certificates[0], err = tls.LoadX509KeyPair(certFile, keyFile)
  - id: serve-signature
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/handshake_server_tls13.go
    title: Go 1.27.5 crypto/tls/handshake_server_tls13.go
    published: null
    accessed: '2026-12-29'
    quote: hs.sigAlg, err = selectSignatureScheme(c.vers, certificate, hs.clientHello.supportedSignatureAlgorithms)
  - id: serve-proof
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/handshake_server_tls13.go
    title: Go 1.27.5 crypto/tls/handshake_server_tls13.go
    published: null
    accessed: '2026-12-29'
    quote: sig, err := crypto.SignMessage(hs.cert.PrivateKey.(crypto.Signer), c.config.rand(), signed, signOpts)
  - id: serve-go127
    url: https://raw.githubusercontent.com/golang/go/go1.27.0/src/net/http/server.go
    title: Go 1.27.0 net/http/server.go
    published: null
    accessed: '2026-12-29'
    quote: tlsListener := tls.NewListener(l, config)
  - id: http-config
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/transport.go
    title: Go 1.27.5 net/http/transport.go
    published: null
    accessed: '2026-12-29'
    quote: cfg := cloneTLSConfig(pconn.t.TLSClientConfig)
  - id: http-custom
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/transport.go
    title: Go 1.27.5 net/http/transport.go
    published: null
    accessed: '2026-12-29'
    quote: "If DialTLSContext is set, the Dial and DialContext hooks are not used for HTTPS\n\t// requests and the TLSClientConfig and TLSHandshakeTimeout\n\t// are ignored."
  - id: tls-fips
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go
    title: Go 1.27.5 crypto/tls/common.go
    published: null
    accessed: '2026-12-29'
    quote: ML-DSA is not available in FIPS 140-3 module v1.0.0.
  - url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/handshake_server_tls13.go
    title: Go 1.27.5 crypto/tls/handshake_server_tls13.go
    published: null
    accessed: '2026-12-29'
    id: serve-resume
    quote: "// Only one of PSK and certificates are used at a time.\n\tif hs.usingPSK {\n\t\treturn nil\n\t}"
---

Go 1.27.5 offers hybrid key exchange on default HTTPS connections. TLS 1.3 authentication can use ML-DSA when the server has a compatible certificate and key.
