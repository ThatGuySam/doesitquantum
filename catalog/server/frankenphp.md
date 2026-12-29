---
schema_version: 3
description: FrankenPHP is a PHP application server built on Caddy.
description_source: https://github.com/php/frankenphp
latest_known_version: v1.14.3
latest_known_version_source: https://github.com/php/frankenphp/releases.atom
latest_known_version_checked: 2026-12-25
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "frankenphp"
name: "FrankenPHP"
kind: "server"
ecosystem: "server"
vendor: "FrankenPHP"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "Confirmed in the stock 1.12.7 distribution, which pins Caddy 2.11.4. A custom TLS group list or a separate HTTPS proxy determines its own behavior."
  sources:
    - url: "https://raw.githubusercontent.com/php/frankenphp/v1.12.7/caddy/go.mod"
      title: "FrankenPHP 1.12.7 build manifest"
      published: null
      accessed: "2026-12-03"
      quote: "github.com/caddyserver/caddy/v2 v2.11.4"
    - url: "https://github.com/caddyserver/caddy/releases/tag/v2.10.0"
      title: "Caddy 2.10 release"
      published: null
      accessed: "2026-12-03"
      quote: "Caddy now supports the standardized `x25519mlkem768` cryptographic group by default."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The cited documentation establishes key exchange. Evidence for post-quantum signatures is insufficient."
  sources: []
summary: "When FrankenPHP terminates HTTPS itself, its bundled Caddy server offers hybrid TLS key exchange to compatible clients by default."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/php/frankenphp/v1.12.7/caddy/go.mod
    title: FrankenPHP 1.12.7 build manifest
    published: null
    accessed: '2026-12-03'
    quote: github.com/caddyserver/caddy/v2 v2.11.4
    id: key-exchange-1
  - url: https://github.com/caddyserver/caddy/releases/tag/v2.10.0
    title: Caddy 2.10 release
    published: null
    accessed: '2026-12-03'
    quote: Caddy now supports the standardized `x25519mlkem768` cryptographic group by default.
    id: key-exchange-2
  - id: fp-config
    url: https://raw.githubusercontent.com/php/frankenphp/v1.14.3/docs/config.md
    title: frankenphp v1.14.3 config.md
    published: '2026-12-24'
    accessed: '2026-12-29'
    quote: By default, FrankenPHP will look for a `Caddyfile` in the current directory.
  - id: fp-entry
    url: https://raw.githubusercontent.com/php/frankenphp/v1.14.3/caddy/frankenphp/main.go
    title: frankenphp v1.14.3 main.go
    published: '2026-12-24'
    accessed: '2026-12-29'
    quote: caddycmd.Main()
  - id: ca-listener
    url: https://raw.githubusercontent.com/caddyserver/caddy/v2.11.9/modules/caddyhttp/app.go
    title: caddy v2.11.9 app.go
    published: '2026-11-05'
    accessed: '2026-12-29'
    quote: ln = tls.NewListener(ln, tlsCfg)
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
  - id: ca-files
    url: https://raw.githubusercontent.com/caddyserver/caddy/v2.11.9/caddyconfig/httpcaddyfile/builtins.go
    title: caddy v2.11.9 builtins.go
    published: '2026-11-05'
    accessed: '2026-12-29'
    quote: '[<cert_file> <key_file>]'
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
  - id: fp-go
    url: https://raw.githubusercontent.com/php/frankenphp/v1.14.3/caddy/go.mod
    title: frankenphp v1.14.3 go.mod
    published: '2026-12-24'
    accessed: '2026-12-29'
    quote: go 1.27.3
  - id: fp-caddy
    url: https://raw.githubusercontent.com/php/frankenphp/v1.14.3/caddy/go.mod
    title: frankenphp v1.14.3 go.mod
    published: '2026-12-24'
    accessed: '2026-12-29'
    quote: github.com/caddyserver/caddy/v2 v2.11.9
  - id: fp-module
    url: https://raw.githubusercontent.com/php/frankenphp/v1.14.3/caddy/frankenphp/main.go
    title: frankenphp v1.14.3 main.go
    published: '2026-12-24'
    accessed: '2026-12-29'
    quote: _ "github.com/caddyserver/caddy/v2/modules/standard"
  - id: fp-magic
    url: https://raw.githubusercontent.com/php/frankenphp/v1.14.3/caddy/go.mod
    title: frankenphp v1.14.3 go.mod
    published: '2026-12-24'
    accessed: '2026-12-29'
    quote: github.com/caddyserver/certmagic v0.25.6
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
    label: FrankenPHP bundled Caddy HTTPS
    operation: tls
    plane: data
    applies_when: Stock FrankenPHP 1.12.7 terminating TLS through its bundled Caddy 2.11.4 and a compatible peer.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        note: Confirmed in the stock 1.12.7 distribution, which pins Caddy 2.11.4. A custom TLS group list or a separate HTTPS proxy determines its own behavior.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
    dependency_review:
      key_exchange:
        status: complete
        note: The pinned Caddy listener provides the default hybrid group.
        source_refs:
          - key-exchange-1
          - key-exchange-2
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: server
        capability: key_exchange
        group: caddy
        target: server/caddy
        version_constraint: Caddy 2.11.4 pinned by FrankenPHP 1.12.7
        applies_when: Stock FrankenPHP 1.12.7 terminating TLS through its bundled Caddy 2.11.4 and a compatible peer.
        feature: TLS group implementation
        source_refs:
          - key-exchange-1
          - key-exchange-2
        selection: selected
        evaluation:
          status: met
          note: The bundled Caddy build supplies the listener and default group.
          bound_version: Caddy 2.11.4
          source_refs:
            - key-exchange-1
            - key-exchange-2
  - id: https-go127-files
    label: FrankenPHP 1.14.3 with Caddy 2.11.9 with certificate files
    operation: tls
    plane: data
    applies_when: FrankenPHP 1.14.3 with Caddy 2.11.9 rebuilt with Go 1.27.5 terminates HTTPS on TCP using the default groups and one matching file certificate. Exclude custom selectors and the Go FIPS module v1.0.0.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - fp-config
      - fp-entry
      - ca-listener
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
          - fp-go
          - fp-caddy
          - fp-module
          - fp-entry
          - fp-config
          - fp-magic
          - ca-listener
          - ca-curves
          - ca-defaults
          - go-group
      signatures:
        status: complete
        note: Caddy loads the pair into Go TLS through CertMagic 0.25.6. A full TLS 1.3 handshake requires a compatible signing key and client.
        source_refs:
          - fp-go
          - fp-caddy
          - fp-module
          - fp-entry
          - fp-config
          - fp-magic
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
        target: server/caddy
        version_constraint: 2.11.9
        capability: key_exchange
        applies_when: FrankenPHP 1.14.3 with Caddy 2.11.9 rebuilt with Go 1.27.5 terminates HTTPS on TCP using the default groups and one matching file certificate. Exclude custom selectors and the Go FIPS module v1.0.0.
        feature: TLS key exchange
        selection: selected
        source_refs:
          - fp-go
          - fp-caddy
          - fp-module
          - fp-entry
          - fp-config
          - fp-magic
          - ca-listener
          - ca-curves
          - ca-defaults
          - go-group
        evaluation:
          status: met
          note: Caddy sets its own group list on the Go TLS listener.
          bound_version: 2.11.9
          source_refs:
            - fp-go
            - fp-caddy
            - fp-module
            - fp-entry
            - fp-config
            - fp-magic
            - ca-listener
            - ca-curves
            - ca-defaults
            - go-group
      - id: tls-signing
        role: server
        group: tls
        target: server/caddy
        version_constraint: 2.11.9
        capability: signatures
        applies_when: FrankenPHP 1.14.3 with Caddy 2.11.9 rebuilt with Go 1.27.5 terminates HTTPS on TCP using the default groups and one matching file certificate. Exclude custom selectors and the Go FIPS module v1.0.0.
        feature: TLS 1.3 CertificateVerify signing
        selection: selected
        source_refs:
          - fp-go
          - fp-caddy
          - fp-module
          - fp-entry
          - fp-config
          - fp-magic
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
          bound_version: 2.11.9
          source_refs:
            - fp-go
            - fp-caddy
            - fp-module
            - fp-entry
            - fp-config
            - fp-magic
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

When FrankenPHP terminates HTTPS itself, its bundled Caddy server offers hybrid TLS key exchange to compatible clients by default.
