---
schema_version: 3
description: Traefik is a reverse proxy and load balancer for applications.
description_source: https://github.com/traefik/traefik
latest_known_version: v3.8.3
latest_known_version_source: https://github.com/traefik/traefik/releases.atom
latest_known_version_checked: 2026-12-18
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "traefik"
name: "Traefik"
kind: "server"
ecosystem: "server"
vendor: "Traefik Labs"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "2.11.26"
  algorithm: "X25519MLKEM768"
  note: "inherits from: go-crypto-tls >= 1.24 with unset curvePreferences; threshold derived from the tagged builds. The tagged builds are 2.11.26 and 3.4.2."
  sources:
    - url: "https://raw.githubusercontent.com/traefik/traefik/v3.4.2/go.mod"
      title: "raw.githubusercontent.com/traefik/traefik/v3.4.2/go.mod"
      published: null
      accessed: "2026-12-03"
      quote: "go 1.24.0"
    - url: "https://raw.githubusercontent.com/traefik/traefik/v2.11.26/go.mod"
      title: "raw.githubusercontent.com/traefik/traefik/v2.11.26/go.mod"
      published: null
      accessed: "2026-12-03"
      quote: "go 1.24.0"
    - url: "https://raw.githubusercontent.com/traefik/traefik/v3.4.2/pkg/tls/tlsmanager.go"
      title: "raw.githubusercontent.com/traefik/traefik/v3.4.2/pkg/tls/tlsmanager.go"
      published: null
      accessed: "2026-12-03"
      quote: "if tlsOption.CurvePreferences != nil"
    - url: "https://go.dev/doc/go1.24"
      title: "Go 1.24 Release Notes - The Go Programming Language"
      published: null
      accessed: "2026-12-03"
      quote: "enabled by default when Config.CurvePreferences is nil."
signatures:
  status: pq-opt-in
  since_version: null
  algorithm: ML-DSA-44, ML-DSA-65 and ML-DSA-87
  note: 'For TLS 1.3 server signing, set certFile and keyFile under tls.certificates to an ML-DSA leaf certificate issued by a private CA and its matching PKCS #8 seed key. The client must trust the chain and support the same signature scheme. Traefik documents server support in 2.11.65, 3.7.21 and 3.8.1. The 3.8.3 test cases cover all three parameter sets.'
  sources:
    - id: tr-server
      url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/docs/content/security/tls-algorithms.md
      title: traefik v3.8.3 tls-algorithms.md
      published: '2026-12-17'
      accessed: '2026-12-29'
      quote: 'Traefik also serves post-quantum ML-DSA certificates, with the private key in the PKCS #8 seed format.'
    - id: tr-pki
      url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/docs/content/security/tls-algorithms.md
      title: traefik v3.8.3 tls-algorithms.md
      published: '2026-12-17'
      accessed: '2026-12-29'
      quote: As public certificate authorities do not issue ML-DSA certificates yet, they require a private certificate authority.
    - id: tr-peer
      url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/docs/content/security/tls-algorithms.md
      title: traefik v3.8.3 tls-algorithms.md
      published: '2026-12-17'
      accessed: '2026-12-29'
      quote: The clients that do not support ML-DSA, including all the TLS 1.2 clients, cannot connect.
    - id: tr-tls-setup
      url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/docs/content/reference/routing-configuration/http/tls/tls-certificates.md
      title: traefik v3.8.3 tls-certificates.md
      published: '2026-12-17'
      accessed: '2026-12-29'
      quote: "tls:\n  certificates:\n    - certFile: /path/to/domain.cert\n      keyFile: /path/to/domain.key"
    - id: tr-v2-11-65
      url: https://raw.githubusercontent.com/traefik/traefik/v2.11.65/docs/content/security/tls-algorithms.md
      title: traefik v2.11.65 tls-algorithms.md
      published: '2026-12-04'
      accessed: '2026-12-29'
      quote: 'Traefik also serves post-quantum ML-DSA certificates, with the private key in the PKCS #8 seed format.'
    - id: tr-v3-7-21
      url: https://raw.githubusercontent.com/traefik/traefik/v3.7.21/docs/content/security/tls-algorithms.md
      title: traefik v3.7.21 tls-algorithms.md
      published: '2026-12-04'
      accessed: '2026-12-29'
      quote: 'Traefik also serves post-quantum ML-DSA certificates, with the private key in the PKCS #8 seed format.'
    - id: tr-v3-8-1
      url: https://raw.githubusercontent.com/traefik/traefik/v3.8.1/docs/content/security/tls-algorithms.md
      title: traefik v3.8.1 tls-algorithms.md
      published: '2026-12-04'
      accessed: '2026-12-29'
      quote: 'Traefik also serves post-quantum ML-DSA certificates, with the private key in the PKCS #8 seed format.'
    - id: tr-dsa44
      url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/pkg/tls/tlsmanager_test.go
      title: traefik v3.8.3 tlsmanager_test.go
      published: '2026-12-17'
      accessed: '2026-12-29'
      quote: mldsa.GenerateKey(mldsa.MLDSA44())
    - id: tr-dsa65
      url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/pkg/tls/tlsmanager_test.go
      title: traefik v3.8.3 tlsmanager_test.go
      published: '2026-12-17'
      accessed: '2026-12-29'
      quote: mldsa.GenerateKey(mldsa.MLDSA65())
    - id: tr-dsa87
      url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/pkg/tls/tlsmanager_test.go
      title: traefik v3.8.3 tlsmanager_test.go
      published: '2026-12-17'
      accessed: '2026-12-29'
      quote: mldsa.GenerateKey(mldsa.MLDSA87())
    - id: tr-server-test
      url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/pkg/tls/tlsmanager_test.go
      title: traefik v3.8.3 tlsmanager_test.go
      published: '2026-12-17'
      accessed: '2026-12-29'
      quote: serverCert, serverKey := generateCertificate(t, test.generateKey, &x509.Certificate{
    - id: tr-mtls-test
      url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/pkg/tls/tlsmanager_test.go
      title: traefik v3.8.3 tlsmanager_test.go
      published: '2026-12-17'
      accessed: '2026-12-29'
      quote: "require.NoError(t, err)\n\t\t\t\t\trequire.NoError(t, <-serverErr)"
  requires:
    - setting
    - private-pki
    - signing-key
summary: Traefik offers hybrid key exchange by default. TLS 1.3 server signing with ML-DSA requires a certificate from a private CA, its matching key and a compatible client.
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: https-go127
scope_sources:
  - url: https://raw.githubusercontent.com/traefik/traefik/v3.4.2/go.mod
    title: raw.githubusercontent.com/traefik/traefik/v3.4.2/go.mod
    published: null
    accessed: '2026-12-03'
    quote: go 1.24.0
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/traefik/traefik/v2.11.26/go.mod
    title: raw.githubusercontent.com/traefik/traefik/v2.11.26/go.mod
    published: null
    accessed: '2026-12-03'
    quote: go 1.24.0
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/traefik/traefik/v3.4.2/pkg/tls/tlsmanager.go
    title: raw.githubusercontent.com/traefik/traefik/v3.4.2/pkg/tls/tlsmanager.go
    published: null
    accessed: '2026-12-03'
    quote: if tlsOption.CurvePreferences != nil
    id: key-exchange-3
  - url: https://go.dev/doc/go1.24
    title: Go 1.24 Release Notes - The Go Programming Language
    published: null
    accessed: '2026-12-03'
    quote: enabled by default when Config.CurvePreferences is nil.
    id: key-exchange-4
  - id: tr-default
    url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/docs/content/security/tls-algorithms.md
    title: traefik v3.8.3 tls-algorithms.md
    published: '2026-12-17'
    accessed: '2026-12-29'
    quote: Traefik terminates TLS with the Go standard library, and its defaults follow the Go defaults.
  - id: tr-cert-select
    url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/pkg/tls/tlsmanager.go
    title: traefik v3.8.3 tlsmanager.go
    published: '2026-12-17'
    accessed: '2026-12-29'
    quote: tlsConfig.GetCertificate = func(clientHello *tls.ClientHelloInfo) (*tls.Certificate, error) {
  - id: tr-kex
    url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/docs/content/security/tls-algorithms.md
    title: traefik v3.8.3 tls-algorithms.md
    published: '2026-12-17'
    accessed: '2026-12-29'
    quote: "By default, Traefik negotiates a post-quantum hybrid key exchange with the TLS 1.3 clients that support one,\nand falls back to a classical elliptic curve for the other clients."
  - id: tr-hybrids
    url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/docs/content/security/tls-algorithms.md
    title: traefik v3.8.3 tls-algorithms.md
    published: '2026-12-17'
    accessed: '2026-12-29'
    quote: "`X25519MLKEM768` is in the Go defaults since Go 1.24,\nand `SecP256r1MLKEM768` and `SecP384r1MLKEM1024` since Go 1.26."
  - id: tr-choice
    url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/docs/content/security/tls-algorithms.md
    title: traefik v3.8.3 tls-algorithms.md
    published: '2026-12-17'
    accessed: '2026-12-29'
    quote: Setting [`curvePreferences`](../reference/routing-configuration/http/tls/tls-options.md#curve-preferences) replaces the default list.
  - id: go-schemes
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/auth.go
    title: go go1.27.5 auth.go
    published: null
    accessed: '2026-12-29'
    quote: "case mldsa.MLDSA44():\n\t\t\treturn []SignatureScheme{MLDSA44}\n\t\tcase mldsa.MLDSA65():\n\t\t\treturn []SignatureScheme{MLDSA65}\n\t\tcase mldsa.MLDSA87():\n\t\t\treturn []SignatureScheme{MLDSA87}"
  - id: go-select
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/handshake_server_tls13.go
    title: go go1.27.5 handshake_server_tls13.go
    published: null
    accessed: '2026-12-29'
    quote: hs.sigAlg, err = selectSignatureScheme(c.vers, certificate, hs.clientHello.supportedSignatureAlgorithms)
  - id: go-sign
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/handshake_server_tls13.go
    title: go go1.27.5 handshake_server_tls13.go
    published: null
    accessed: '2026-12-29'
    quote: sig, err := crypto.SignMessage(hs.cert.PrivateKey.(crypto.Signer), c.config.rand(), signed, signOpts)
  - id: tr-go
    url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/go.mod
    title: traefik v3.8.3 go.mod
    published: '2026-12-17'
    accessed: '2026-12-29'
    quote: "go 1.27.0\n\ntoolchain go1.27.5"
  - id: tr-keys
    url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/pkg/tls/tlsmanager.go
    title: traefik v3.8.3 tlsmanager.go
    published: '2026-12-17'
    accessed: '2026-12-29'
    quote: cert, err := tls.X509KeyPair(certFile, keyFile)
  - id: go-sig-use
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/handshake_server_tls13.go
    title: go go1.27.5 handshake_server_tls13.go
    published: null
    accessed: '2026-12-29'
    quote: certVerifyMsg.signatureAlgorithm = hs.sigAlg
  - id: tr-backend
    url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/docs/content/security/tls-algorithms.md
    title: traefik v3.8.3 tls-algorithms.md
    published: '2026-12-17'
    accessed: '2026-12-29'
    quote: "By default, Traefik connects to the backends over TLS with the Go defaults for the key exchange.\nIt offers the post-quantum hybrid key exchanges to the backends that support TLS 1.3,\nand falls back to a classical elliptic curve for the other backends, without any error."
  - id: tr-http
    url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/pkg/server/service/transport.go
    title: traefik v3.8.3 transport.go
    published: '2026-12-17'
    accessed: '2026-12-29'
    quote: 'TLSClientConfig:       tlsConfig,'
  - id: tr-overrides
    url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/docs/content/security/tls-algorithms.md
    title: traefik v3.8.3 tls-algorithms.md
    published: '2026-12-17'
    accessed: '2026-12-29'
    quote: replaces the default list, with the same values as the TLS options.
  - id: tr-outbound
    url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/pkg/server/service/transport.go
    title: traefik v3.8.3 transport.go
    published: '2026-12-17'
    accessed: '2026-12-29'
    quote: 'CurvePreferences: curvePreferences,'
  - id: tr-transport
    url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/pkg/server/service/transport.go
    title: traefik v3.8.3 transport.go
    published: '2026-12-17'
    accessed: '2026-12-29'
    quote: 'Nothing to configure: the transport uses the Go defaults.'
  - id: tr-pure-doc
    url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/docs/content/reference/routing-configuration/http/tls/tls-options.md
    title: traefik v3.8.3 tls-options.md
    published: '2026-12-17'
    accessed: '2026-12-29'
    quote: The pure post-quantum key exchange `MLKEM1024` is not enabled by default, and is only offered when listed.
  - id: tr-min
    url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/docs/content/security/tls-algorithms.md
    title: traefik v3.8.3 tls-algorithms.md
    published: '2026-12-17'
    accessed: '2026-12-29'
    quote: When all the clients support it, set `minVersion` to `VersionTLS13`.
  - id: tr-pure-case
    url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/pkg/tls/tlsmanager_test.go
    title: traefik v3.8.3 tlsmanager_test.go
    published: '2026-12-17'
    accessed: '2026-12-29'
    quote: '{desc: "MLKEM1024", curve: "MLKEM1024", expected: tls.MLKEM1024}'
  - id: tr-pure-check
    url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/pkg/tls/tlsmanager_test.go
    title: traefik v3.8.3 tlsmanager_test.go
    published: '2026-12-17'
    accessed: '2026-12-29'
    quote: assert.Equal(t, test.expected, client.ConnectionState().CurveID)
  - id: tr-pure-id
    url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/pkg/tls/certificate.go
    title: traefik v3.8.3 certificate.go
    published: '2026-12-17'
    accessed: '2026-12-29'
    quote: '`MLKEM1024`: tls.MLKEM1024,'
  - id: tr-tls-curve
    url: https://raw.githubusercontent.com/traefik/traefik/v3.8.3/pkg/tls/tlsmanager.go
    title: traefik v3.8.3 tlsmanager.go
    published: '2026-12-17'
    accessed: '2026-12-29'
    quote: conf.CurvePreferences = append(conf.CurvePreferences, curveID)
scopes:
  - id: tls
    label: Traefik HTTPS router listener
    operation: tls
    plane: data
    applies_when: A tagged Traefik build from the documented Go 1.24 line with CurvePreferences unset and a hybrid-capable client.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        note: 'inherits from: go-crypto-tls >= 1.24 with unset curvePreferences; threshold derived from the tagged builds.'
        basis: primary
        since_version: 2.11.26 / 3.4.2
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
    dependency_review:
      key_exchange:
        status: complete
        note: Go supplies the hybrid group under the stock curve policy for this build.
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: server
        capability: key_exchange
        group: go
        target: runtime/go
        version_constraint: Go 1.24 or later, tagged build
        applies_when: A tagged Traefik build from the documented Go 1.24 line with CurvePreferences unset and a hybrid-capable client.
        feature: TLS group implementation
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
        selection: selected
        evaluation:
          status: met
          note: The tagged build and default curve setting select Go’s hybrid TLS group.
          bound_version: Go 1.24 in the documented release
          source_refs:
            - key-exchange-1
            - key-exchange-2
            - key-exchange-3
            - key-exchange-4
  - id: https-go127
    label: Traefik 3.8.3 HTTPS listener
    operation: tls
    plane: data
    applies_when: Traefik 3.8.3 with Go 1.27.5 terminates HTTPS on the router. The default groups apply unless overridden.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - tr-default
      - tr-cert-select
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        algorithm: X25519MLKEM768, SecP256r1MLKEM768 and SecP384r1MLKEM1024
        since_version: null
        basis: primary
        note: With curvePreferences unset, the listener prefers a hybrid group shared with the TLS 1.3 client. Other clients can negotiate classical key exchange.
        source_refs:
          - tr-kex
          - tr-hybrids
          - tr-choice
      - role: server
        capability: signatures
        status: pq-opt-in
        algorithm: ML-DSA-44, ML-DSA-65 and ML-DSA-87
        since_version: null
        basis: primary
        note: 'For TLS 1.3 server signing, set certFile and keyFile under tls.certificates to an ML-DSA leaf certificate issued by a private CA and its matching PKCS #8 seed key. The client must trust the chain and support the same signature scheme. Traefik documents server support in 2.11.65, 3.7.21 and 3.8.1. The 3.8.3 test cases cover all three parameter sets.'
        source_refs:
          - tr-server
          - tr-pki
          - tr-peer
          - tr-tls-setup
          - tr-dsa44
          - tr-dsa65
          - tr-dsa87
          - tr-server-test
          - tr-mtls-test
          - go-schemes
          - go-select
          - go-sign
    dependency_review:
      key_exchange:
        status: complete
        note: Go supplies the default groups when Traefik leaves curvePreferences unset.
        source_refs:
          - tr-go
          - tr-default
          - tr-kex
          - tr-hybrids
      signatures:
        status: complete
        note: Traefik loads a configured key pair into Go TLS. A full TLS 1.3 handshake needs an ML-DSA leaf key and an accepting client.
        source_refs:
          - tr-go
          - tr-keys
          - tr-server
          - tr-peer
          - go-select
          - go-sig-use
          - go-sign
    requirements:
      - id: tls-groups
        role: server
        group: tls
        target: runtime/go
        version_constraint: 1.27.5
        capability: key_exchange
        applies_when: Traefik 3.8.3 with Go 1.27.5 terminates HTTPS on the router. The default groups apply unless overridden.
        feature: TLS key exchange
        selection: selected
        source_refs:
          - tr-go
          - tr-default
          - tr-kex
          - tr-hybrids
        evaluation:
          status: met
          note: Go supplies the default groups when Traefik leaves curvePreferences unset.
          bound_version: 1.27.5
          source_refs:
            - tr-go
            - tr-default
            - tr-kex
            - tr-hybrids
      - id: tls-signing
        role: server
        group: tls
        target: runtime/go
        version_constraint: 1.27.5
        capability: signatures
        applies_when: Traefik 3.8.3 with Go 1.27.5 terminates HTTPS on the router. The default groups apply unless overridden.
        feature: TLS 1.3 CertificateVerify signing
        selection: selected
        source_refs:
          - tr-go
          - tr-keys
          - tr-server
          - tr-peer
          - go-select
          - go-sig-use
          - go-sign
        evaluation:
          status: setup
          note: Traefik loads a configured key pair into Go TLS. A full TLS 1.3 handshake needs an ML-DSA leaf key and an accepting client.
          bound_version: 1.27.5
          source_refs:
            - tr-go
            - tr-keys
            - tr-server
            - tr-peer
            - go-select
            - go-sig-use
            - go-sign
  - id: https-backend-go127
    label: Traefik 3.8.3 HTTPS backend
    operation: tls
    plane: data
    applies_when: Traefik 3.8.3 built with Go 1.27.5 connects to an HTTPS backend using the default HTTP servers transport.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - tr-backend
      - tr-http
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        algorithm: X25519MLKEM768, SecP256r1MLKEM768 and SecP384r1MLKEM1024
        since_version: null
        basis: primary
        note: Traefik offers hybrid groups to TLS 1.3 backends. The backend chooses the group and classical fallback is possible. Setting curvePreferences on the servers transport replaces the defaults.
        source_refs:
          - tr-backend
          - tr-hybrids
          - tr-overrides
          - tr-outbound
    dependency_review:
      key_exchange:
        status: complete
        note: With no protocol overrides, the HTTP transport uses Go’s default TLS groups.
        source_refs:
          - tr-go
          - tr-backend
          - tr-transport
          - tr-http
      signatures: unreviewed
    requirements:
      - id: tls-groups
        role: client
        group: tls
        target: runtime/go
        version_constraint: 1.27.5
        capability: key_exchange
        applies_when: Traefik 3.8.3 built with Go 1.27.5 connects to an HTTPS backend using the default HTTP servers transport.
        feature: TLS key exchange
        selection: selected
        source_refs:
          - tr-go
          - tr-backend
          - tr-transport
          - tr-http
        evaluation:
          status: met
          note: With no protocol overrides, the HTTP transport uses Go’s default TLS groups.
          bound_version: 1.27.5
          source_refs:
            - tr-go
            - tr-backend
            - tr-transport
            - tr-http
  - id: https-mlkem1024
    label: Traefik 3.8.3 HTTPS listener with ML-KEM-1024
    operation: tls
    plane: data
    applies_when: Traefik 3.8.3 with Go 1.27.5 terminates HTTPS with minVersion set to VersionTLS13 and curvePreferences set to [MLKEM1024].
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - tr-default
      - tr-pure-doc
    claims:
      - role: server
        capability: key_exchange
        status: pq-opt-in
        algorithm: MLKEM1024
        since_version: null
        basis: primary
        note: The router can require ML-KEM-1024 alone. Set MLKEM1024 as the only group and require TLS 1.3. A client without this group cannot complete a fresh key exchange.
        source_refs:
          - tr-pure-doc
          - tr-choice
          - tr-min
          - tr-pure-case
          - tr-pure-check
    dependency_review:
      key_exchange:
        status: complete
        note: The router passes the explicit MLKEM1024 selection to Go TLS.
        source_refs:
          - tr-go
          - tr-pure-id
          - tr-tls-curve
          - tr-pure-doc
      signatures: unreviewed
    requirements:
      - id: tls-groups
        role: server
        group: tls
        target: runtime/go
        version_constraint: 1.27.5
        capability: key_exchange
        applies_when: Traefik 3.8.3 with Go 1.27.5 terminates HTTPS with minVersion set to VersionTLS13 and curvePreferences set to [MLKEM1024].
        feature: TLS key exchange
        selection: selected
        source_refs:
          - tr-go
          - tr-pure-id
          - tr-tls-curve
          - tr-pure-doc
        evaluation:
          status: setup
          note: The router passes the explicit MLKEM1024 selection to Go TLS.
          bound_version: 1.27.5
          source_refs:
            - tr-go
            - tr-pure-id
            - tr-tls-curve
            - tr-pure-doc
---

Traefik offers hybrid key exchange by default. TLS 1.3 server signing with ML-DSA requires a certificate from a private CA, its matching key and a compatible client.
