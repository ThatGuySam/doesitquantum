---
schema_version: 3
description: Caddy is a web server and reverse proxy that manages HTTPS certificates.
description_source: https://github.com/caddyserver/caddy
latest_known_version: v2.11.9
latest_known_version_source: https://api.github.com/repos/caddyserver/caddy/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "caddy"
name: "Caddy"
kind: "server"
ecosystem: "server"
vendor: "Caddy Project"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "2.10.0"
  algorithm: "X25519MLKEM768"
  note: "inherits from: go-crypto-tls >= 1.24 for the standardized hybrid."
  sources:
    - url: "https://api.github.com/repos/caddyserver/caddy/releases/tags/v2.10.0"
      title: "api.github.com/repos/caddyserver/caddy/releases/tags/v2.10.0"
      published: "2025-04-18"
      accessed: "2026-12-03"
      quote: "Caddy now supports the standardized `x25519mlkem768` cryptographic group by default."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Go 1.27 supports TLS ML-DSA; evidence for bundled Caddy certificates is separate."
  sources: []
summary: "Use the stock curve list and check the Go version in custom Caddy builds."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "github.com/caddyserver"
statements:
  - url: "https://github.com/caddyserver/caddy/releases/tag/v2.10.0"
    title: "Caddy 2.10.0 release notes"
    published: "2025-04-18"
    accessed: "2026-12-03"
    quote: "Caddy now supports the standardized x25519mlkem768 cryptographic group by default."
    publisher: "Caddy"
    kind: "release-notes"
headline_scope: tls
scope_sources:
  - url: https://api.github.com/repos/caddyserver/caddy/releases/tags/v2.10.0
    title: api.github.com/repos/caddyserver/caddy/releases/tags/v2.10.0
    published: '2025-04-18'
    accessed: '2026-12-03'
    quote: Caddy now supports the standardized `x25519mlkem768` cryptographic group by default.
    id: key-exchange-1
  - id: caddy-go
    url: https://raw.githubusercontent.com/caddyserver/caddy/v2.10.0/go.mod
    title: Caddy v2.10.0 Go manifest
    quote: go 1.24
    published: null
    accessed: '2026-12-03'
  - id: go-default
    url: https://go.dev/doc/go1.24#crypto/tls
    title: Go 1.24 crypto/tls release notes
    quote: is now supported and is enabled by default when
    published: null
    accessed: '2026-12-03'
  - id: ca-listener
    url: https://raw.githubusercontent.com/caddyserver/caddy/v2.11.9/modules/caddyhttp/app.go
    title: caddy v2.11.9 app.go
    published: '2026-11-05'
    accessed: '2026-12-29'
    quote: ln = tls.NewListener(ln, tlsCfg)
  - id: ca-files
    url: https://raw.githubusercontent.com/caddyserver/caddy/v2.11.9/caddyconfig/httpcaddyfile/builtins.go
    title: caddy v2.11.9 builtins.go
    published: '2026-11-05'
    accessed: '2026-12-29'
    quote: '[<cert_file> <key_file>]'
  - id: ca-curves
    url: https://raw.githubusercontent.com/caddyserver/caddy/v2.11.9/modules/caddytls/connpolicy.go
    title: caddy v2.11.9 connpolicy.go
    published: '2026-11-05'
    accessed: '2026-12-29'
    quote: "if len(cfg.CurvePreferences) == 0 {\n\t\tcfg.CurvePreferences = defaultCurves"
  - id: ca-defaults
    url: https://raw.githubusercontent.com/caddyserver/caddy/v2.11.9/modules/caddytls/values.go
    title: caddy v2.11.9 values.go
    published: '2026-11-05'
    accessed: '2026-12-29'
    quote: "var defaultCurves = []tls.CurveID{\n\ttls.X25519MLKEM768,\n\ttls.X25519,\n\ttls.CurveP256,\n}"
  - id: go-group
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/handshake_server_tls13.go
    title: go go1.27.5 handshake_server_tls13.go
    published: null
    accessed: '2026-12-29'
    quote: First, if a post-quantum key exchange is available, use one.
  - id: ca-file-pair
    url: https://raw.githubusercontent.com/caddyserver/caddy/v2.11.9/caddyconfig/httpcaddyfile/builtins.go
    title: caddy v2.11.9 builtins.go
    published: '2026-11-05'
    accessed: '2026-12-29'
    quote: "fileLoader = append(fileLoader, caddytls.CertKeyFilePair{\n\t\t\t\tCertificate: certFilename,\n\t\t\t\tKey:         keyFilename,"
  - id: ca-format
    url: https://raw.githubusercontent.com/caddyserver/caddy/v2.11.9/modules/caddytls/fileloader.go
    title: caddy v2.11.9 fileloader.go
    published: '2026-11-05'
    accessed: '2026-12-29'
    quote: 'The format of the cert and key. Can be "pem". Default: "pem"'
  - id: ca-clear
    url: https://raw.githubusercontent.com/caddyserver/caddy/v2.11.9/modules/caddytls/fileloader.go
    title: caddy v2.11.9 fileloader.go
    published: '2026-11-05'
    accessed: '2026-12-29'
    quote: encrypted private keys are not supported
  - id: ca-pem
    url: https://raw.githubusercontent.com/caddyserver/caddy/v2.11.9/modules/caddytls/fileloader.go
    title: caddy v2.11.9 fileloader.go
    published: '2026-11-05'
    accessed: '2026-12-29'
    quote: cert, err = tls.X509KeyPair(certData, keyData)
  - id: ca-cache
    url: https://raw.githubusercontent.com/caddyserver/caddy/v2.11.9/modules/caddytls/tls.go
    title: caddy v2.11.9 tls.go
    published: '2026-11-05'
    accessed: '2026-12-29'
    quote: hash, err := magic.CacheUnmanagedTLSCertificate(ctx, cert.Certificate, cert.Tags)
  - id: ca-choose
    url: https://raw.githubusercontent.com/caddyserver/caddy/v2.11.9/modules/caddytls/connpolicy.go
    title: caddy v2.11.9 connpolicy.go
    published: '2026-11-05'
    accessed: '2026-12-29'
    quote: return cfg.GetCertificateWithContext(ctx, hello)
  - id: magic-single
    url: https://raw.githubusercontent.com/caddyserver/certmagic/v0.25.6/handshake.go
    title: certmagic v0.25.6 handshake.go
    published: null
    accessed: '2026-12-29'
    quote: There's only one choice, so we would always return that one
  - id: go-parse
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/tls.go
    title: go go1.27.5 tls.go
    published: null
    accessed: '2026-12-29'
    quote: "case *mldsa.PublicKey:\n\t\tpriv, ok := cert.PrivateKey.(*mldsa.PrivateKey)"
  - id: go-seed
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/x509/pkcs8.go
    title: go go1.27.5 pkcs8.go
    published: null
    accessed: '2026-12-29'
    quote: 'case 0x80: // IMPLICIT [0] OCTET STRING (seed)'
  - id: go-key
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/x509/pkcs8.go
    title: go go1.27.5 pkcs8.go
    published: null
    accessed: '2026-12-29'
    quote: return mldsa.NewPrivateKey(params, privKey.PrivateKey[2:])
  - id: go-schemes
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/auth.go
    title: go go1.27.5 auth.go
    published: null
    accessed: '2026-12-29'
    quote: "case mldsa.MLDSA44():\n\t\t\treturn []SignatureScheme{MLDSA44}\n\t\tcase mldsa.MLDSA65():\n\t\t\treturn []SignatureScheme{MLDSA65}\n\t\tcase mldsa.MLDSA87():\n\t\t\treturn []SignatureScheme{MLDSA87}"
  - id: go-tls13
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go
    title: go go1.27.5 common.go
    published: null
    accessed: '2026-12-29'
    quote: ML-DSA codepoints are only defined for TLS 1.3.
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
  - id: ca-release
    url: https://raw.githubusercontent.com/caddyserver/caddy/v2.11.9/.github/workflows/release.yml
    title: caddy v2.11.9 release.yml
    published: '2026-11-05'
    accessed: '2026-12-29'
    quote: 'GO_SEMVER: ''~1.27.0'''
  - id: ca-version
    url: https://raw.githubusercontent.com/caddyserver/caddy/v2.11.9/.github/workflows/release.yml
    title: caddy v2.11.9 release.yml
    published: '2026-11-05'
    accessed: '2026-12-29'
    quote: 'go-version: ${{ matrix.GO_SEMVER }}'
  - id: ca-module
    url: https://raw.githubusercontent.com/caddyserver/caddy/v2.11.9/go.mod
    title: caddy v2.11.9 go.mod
    published: '2026-11-05'
    accessed: '2026-12-29'
    quote: go 1.26.0
  - id: ca-magic
    url: https://raw.githubusercontent.com/caddyserver/caddy/v2.11.9/go.mod
    title: caddy v2.11.9 go.mod
    published: '2026-11-05'
    accessed: '2026-12-29'
    quote: github.com/caddyserver/certmagic v0.25.6
  - id: magic-leaf
    url: https://raw.githubusercontent.com/caddyserver/certmagic/v0.25.6/certificates.go
    title: certmagic v0.25.6 certificates.go
    published: null
    accessed: '2026-12-29'
    quote: cert.Certificate = tlsCert
  - id: go-signer
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go
    title: go go1.27.5 common.go
    published: null
    accessed: '2026-12-29'
    quote: "This must implement [crypto.Signer] with an RSA, ECDSA, Ed25519\n\t// (TLS 1.2+), or ML-DSA (TLS 1.3) PublicKey."
  - id: go-sig-use
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/handshake_server_tls13.go
    title: go go1.27.5 handshake_server_tls13.go
    published: null
    accessed: '2026-12-29'
    quote: certVerifyMsg.signatureAlgorithm = hs.sigAlg
  - id: go-fips
    url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/crypto/tls/common.go
    title: go go1.27.5 common.go
    published: null
    accessed: '2026-12-29'
    quote: ML-DSA is not available in FIPS 140-3 module v1.0.0.
scopes:
  - id: tls
    label: Caddy stock HTTPS listener
    operation: tls
    plane: data
    applies_when: Stock Caddy 2.10.0 or later with default TLS groups and a compatible client.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - caddy-go
      - go-default
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        note: 'inherits from: go-crypto-tls >= 1.24 for the standardized hybrid.'
        basis: primary
        since_version: 2.10.0
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange:
        status: complete
        note: Go’s TLS implementation provides the default hybrid group for this stock build.
        source_refs:
          - caddy-go
          - go-default
          - key-exchange-1
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: server
        capability: key_exchange
        group: go
        target: runtime/go
        version_constraint: Go 1.24 for Caddy 2.10.0
        applies_when: Stock Caddy 2.10.0 or later with default TLS groups and a compatible client.
        feature: TLS group implementation
        source_refs:
          - caddy-go
          - go-default
          - key-exchange-1
        selection: selected
        evaluation:
          status: met
          note: The tagged build requires Go 1.24 and Caddy documents the group default.
          bound_version: Go 1.24 for the Caddy 2.10.0 build
          source_refs:
            - caddy-go
            - go-default
            - key-exchange-1
  - id: https-go127-files
    label: Caddy 2.11.9 with certificate files
    operation: tls
    plane: data
    applies_when: Caddy 2.11.9 rebuilt with Go 1.27.5 terminates HTTPS on TCP using the default groups and one matching file certificate. Exclude custom selectors and the Go FIPS module v1.0.0.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - ca-listener
      - ca-files
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        algorithm: X25519MLKEM768
        since_version: null
        basis: primary
        note: With the stock group list, a compatible TLS 1.3 client can negotiate X25519MLKEM768. X25519 and P-256 remain available.
        source_refs:
          - ca-curves
          - ca-defaults
          - go-group
      - role: server
        capability: signatures
        status: pq-opt-in
        algorithm: ML-DSA-44, ML-DSA-65 and ML-DSA-87
        since_version: null
        basis: primary
        note: 'Set tls <cert_file> <key_file> for one hostname with a trusted ML-DSA leaf certificate and an unencrypted matching PKCS #8 seed key, both in PEM. The TLS 1.3 client must offer the matching scheme. This covers CertificateVerify only.'
        source_refs:
          - ca-files
          - ca-file-pair
          - ca-format
          - ca-clear
          - ca-pem
          - ca-cache
          - ca-choose
          - magic-single
          - go-parse
          - go-seed
          - go-key
          - go-schemes
          - go-tls13
          - go-select
          - go-sign
    dependency_review:
      key_exchange:
        status: complete
        note: Caddy sets its own group list on the Go TLS listener.
        source_refs:
          - ca-release
          - ca-version
          - ca-module
          - ca-listener
          - ca-curves
          - ca-defaults
          - go-group
      signatures:
        status: complete
        note: Caddy loads the pair into Go TLS through CertMagic 0.25.6. A full TLS 1.3 handshake requires a compatible signing key and client.
        source_refs:
          - ca-release
          - ca-version
          - ca-module
          - ca-magic
          - ca-listener
          - ca-pem
          - ca-cache
          - ca-choose
          - magic-leaf
          - magic-single
          - go-signer
          - go-sig-use
          - go-sign
          - go-fips
    requirements:
      - id: tls-groups
        role: server
        group: tls
        target: runtime/go
        version_constraint: 1.27.5
        capability: key_exchange
        applies_when: Caddy 2.11.9 rebuilt with Go 1.27.5 terminates HTTPS on TCP using the default groups and one matching file certificate. Exclude custom selectors and the Go FIPS module v1.0.0.
        feature: TLS key exchange
        selection: selected
        source_refs:
          - ca-release
          - ca-version
          - ca-module
          - ca-listener
          - ca-curves
          - ca-defaults
          - go-group
        evaluation:
          status: met
          note: Caddy sets its own group list on the Go TLS listener.
          bound_version: 1.27.5
          source_refs:
            - ca-release
            - ca-version
            - ca-module
            - ca-listener
            - ca-curves
            - ca-defaults
            - go-group
      - id: tls-signing
        role: server
        group: tls
        target: runtime/go
        version_constraint: 1.27.5
        capability: signatures
        applies_when: Caddy 2.11.9 rebuilt with Go 1.27.5 terminates HTTPS on TCP using the default groups and one matching file certificate. Exclude custom selectors and the Go FIPS module v1.0.0.
        feature: TLS 1.3 CertificateVerify signing
        selection: selected
        source_refs:
          - ca-release
          - ca-version
          - ca-module
          - ca-magic
          - ca-listener
          - ca-pem
          - ca-cache
          - ca-choose
          - magic-leaf
          - magic-single
          - go-signer
          - go-sig-use
          - go-sign
          - go-fips
        evaluation:
          status: setup
          note: Caddy loads the pair into Go TLS through CertMagic 0.25.6. A full TLS 1.3 handshake requires a compatible signing key and client.
          bound_version: 1.27.5
          source_refs:
            - ca-release
            - ca-version
            - ca-module
            - ca-magic
            - ca-listener
            - ca-pem
            - ca-cache
            - ca-choose
            - magic-leaf
            - magic-single
            - go-signer
            - go-sig-use
            - go-sign
            - go-fips
---

Use the stock curve list and check the Go version in custom Caddy builds.

## Official statements

- [Caddy 2.10.0 release notes](<https://github.com/caddyserver/caddy/releases/tag/v2.10.0>) · 2025-04-18
