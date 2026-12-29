---
schema_version: 3
description: The Viper remote module delegates configured network key-value stores to the crypt module.
description_source: https://proxy.golang.org/github.com/spf13/viper/remote/@v/v1.21.0.mod
latest_known_version: v1.21.0
latest_known_version_source: https://proxy.golang.org/github.com/spf13/viper/remote/@latest
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: The Viper remote module delegates configured network key-value stores to the crypt module.
aliases: []
registry: go/github.com/spf13/viper/remote
id: github.com/spf13/viper/remote
name: Viper remote configuration
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The Viper remote module delegates configured network key-value stores to the crypt module.
  sources:
    - url: https://proxy.golang.org/github.com/spf13/viper/remote/@v/v1.21.0.mod
      title: Viper remote module 1.21.0 dependencies
      published: null
      accessed: 2026-12-10
      quote: github.com/sagikazarmark/crypt v0.31.0
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The Viper remote module delegates configured network key-value stores to the crypt module.
  sources:
    - url: https://proxy.golang.org/github.com/spf13/viper/remote/@v/v1.21.0.mod
      title: Viper remote module 1.21.0 dependencies
      published: null
      accessed: 2026-12-10
      quote: github.com/sagikazarmark/crypt v0.31.0
summary: The Viper remote module delegates configured network key-value stores to the crypt module.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://proxy.golang.org/github.com/spf13/viper/remote/@v/v1.21.0.mod
dependencies:
  - target: go/github.com/sagikazarmark/crypt
    constraint: v0.31.0
    usage: runtime
    source: https://proxy.golang.org/github.com/spf13/viper/remote/@v/v1.21.0.mod
    basis: declared
  - target: go/github.com/spf13/viper
    constraint: v1.21.0
    usage: runtime
    source: https://proxy.golang.org/github.com/spf13/viper/remote/@v/v1.21.0.mod
    basis: declared
headline_scope: tls
scopes:
  - id: tls
    label: Viper remote store connection
    operation: tls
    plane: data
    applies_when: A configured Viper remote store supplies configuration data.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - vr-get
      - vr-manager
      - vr-other
      - vr-secret
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs:
          - vr-get
          - vr-manager
          - vr-other
          - vr-secret
        note: The store, provider version, endpoint and Go build determine whether TLS is used and how the peer authenticates.
      - role: client
        capability: signatures
        status: unknown
        source_refs:
          - vr-get
          - vr-manager
          - vr-other
          - vr-secret
        note: The store, provider version, endpoint and Go build determine whether TLS is used and how the peer authenticates.
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: nats-info-go127
    label: Viper remote 1.21.0 with a TLS-required NATS server
    operation: tls
    plane: data
    applies_when: Viper and remote 1.21.0 use one nats:// endpoint without a keyring. The build selects crypt 0.31.0 and nats.go 1.45.0 without module replacements. The initial NATS INFO requires TLS. The build uses Go 1.27.5 with Go 1.27 main-module defaults, standard non-FIPS settings and a full TLS 1.3 handshake over TCP.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - vr-manager
      - vr-store
      - vr-connect
      - vr-client
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: Go offers X25519MLKEM768 alongside P-384. The NATS server selects the group and can choose a classical exchange.
        basis: primary
        algorithm: X25519MLKEM768
        since_version: null
        source_refs:
          - module-floor-2
          - vr-viper
          - vr-reader
          - vr-register
          - vr-nats
          - vr-supplier
          - vr-backend
          - vr-manager
          - vr-store
          - vr-connect
          - vr-check
          - vr-dispatch
          - vr-upgrade
          - vr-ssl
          - vr-config
          - vr-server
          - vr-client
          - vr-tls
          - tls-empty
          - tls-hello
          - tls-selected
          - tls-module
      - role: client
        capability: signatures
        status: pq-opt-in
        note: Go can verify an ML-DSA CertificateVerify signature when the NATS server uses a matching ML-DSA leaf and private key with a trusted chain. Issuer signatures and application credentials are separate.
        basis: primary
        algorithm: ML-DSA-44, ML-DSA-65 and ML-DSA-87
        since_version: null
        source_refs:
          - module-floor-2
          - vr-viper
          - vr-reader
          - vr-register
          - vr-nats
          - vr-supplier
          - vr-backend
          - vr-manager
          - vr-store
          - vr-connect
          - vr-check
          - vr-dispatch
          - vr-upgrade
          - vr-ssl
          - vr-config
          - vr-server
          - vr-client
          - vr-tls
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
        note: The standard manager delegates to nats.go. The server’s TLS requirement triggers Go TLS after the initial INFO message. Other stores and encryption of stored values are outside this scope. The default groups apply in this build.
        source_refs:
          - module-floor-2
          - vr-viper
          - vr-reader
          - vr-register
          - vr-nats
          - vr-supplier
          - vr-backend
          - vr-manager
          - vr-store
          - vr-connect
          - vr-check
          - vr-dispatch
          - vr-upgrade
          - vr-ssl
          - vr-config
          - vr-server
          - vr-client
          - vr-tls
          - tls-hello
          - tls-selected
      signatures:
        status: complete
        note: The standard manager delegates to nats.go. The server’s TLS requirement triggers Go TLS after the initial INFO message. Other stores and encryption of stored values are outside this scope. The peer must supply a compatible signing key and certificate.
        source_refs:
          - module-floor-2
          - vr-viper
          - vr-reader
          - vr-register
          - vr-nats
          - vr-supplier
          - vr-backend
          - vr-manager
          - vr-store
          - vr-connect
          - vr-check
          - vr-dispatch
          - vr-upgrade
          - vr-ssl
          - vr-config
          - vr-server
          - vr-client
          - vr-tls
          - tls-schemes
          - tls-proof
          - tls-verifier
    requirements:
      - id: go-offer
        role: client
        capability: key_exchange
        group: go-tls
        target: go/crypto/tls
        version_constraint: Go 1.27.5
        applies_when: Viper and remote 1.21.0 use one nats:// endpoint without a keyring. The build selects crypt 0.31.0 and nats.go 1.45.0 without module replacements. The initial NATS INFO requires TLS. The build uses Go 1.27.5 with Go 1.27 main-module defaults, standard non-FIPS settings and a full TLS 1.3 handshake over TCP.
        feature: TLS 1.3 hybrid group offer
        source_refs:
          - vr-manager
          - vr-store
          - vr-connect
          - vr-client
        selection: selected
        evaluation:
          status: met
          bound_version: 1.27.5
          note: The standard manager delegates to nats.go. The server’s TLS requirement triggers Go TLS after the initial INFO message. Other stores and encryption of stored values are outside this scope. The default groups apply in this build.
          source_refs:
            - module-floor-2
            - vr-viper
            - vr-reader
            - vr-register
            - vr-nats
            - vr-supplier
            - vr-backend
            - vr-manager
            - vr-store
            - vr-connect
            - vr-check
            - vr-dispatch
            - vr-upgrade
            - vr-ssl
            - vr-config
            - vr-server
            - vr-client
            - vr-tls
            - tls-hello
            - tls-selected
      - id: go-verification
        role: client
        capability: signatures
        group: go-tls
        target: go/crypto/tls
        version_constraint: Go 1.27.5
        applies_when: Viper and remote 1.21.0 use one nats:// endpoint without a keyring. The build selects crypt 0.31.0 and nats.go 1.45.0 without module replacements. The initial NATS INFO requires TLS. The build uses Go 1.27.5 with Go 1.27 main-module defaults, standard non-FIPS settings and a full TLS 1.3 handshake over TCP.
        feature: TLS 1.3 CertificateVerify verification
        source_refs:
          - vr-manager
          - vr-store
          - vr-connect
          - vr-client
        selection: selected
        evaluation:
          status: setup
          bound_version: 1.27.5
          note: The standard manager delegates to nats.go. The server’s TLS requirement triggers Go TLS after the initial INFO message. Other stores and encryption of stored values are outside this scope. The peer must supply a compatible signing key and certificate.
          source_refs:
            - module-floor-2
            - vr-viper
            - vr-reader
            - vr-register
            - vr-nats
            - vr-supplier
            - vr-backend
            - vr-manager
            - vr-store
            - vr-connect
            - vr-check
            - vr-dispatch
            - vr-upgrade
            - vr-ssl
            - vr-config
            - vr-server
            - vr-client
            - vr-tls
            - tls-schemes
            - tls-proof
            - tls-verifier
scope_sources:
  - id: vr-get
    url: https://raw.githubusercontent.com/spf13/viper/0b6c29e0b76b872a5ee00e4d167f4b16893ca975/remote/remote.go
    title: viper v1.21.0 remote.go
    published: null
    accessed: '2026-12-29'
    quote: b, err := cm.Get(rp.Path())
  - id: vr-manager
    url: https://raw.githubusercontent.com/spf13/viper/0b6c29e0b76b872a5ee00e4d167f4b16893ca975/remote/remote.go
    title: viper v1.21.0 remote.go
    published: null
    accessed: '2026-12-29'
    quote: "case \"nats\":\n\t\t\tcm, err = crypt.NewStandardNatsConfigManager(endpoints)"
  - id: vr-other
    url: https://raw.githubusercontent.com/spf13/viper/0b6c29e0b76b872a5ee00e4d167f4b16893ca975/remote/remote.go
    title: viper v1.21.0 remote.go
    published: null
    accessed: '2026-12-29'
    quote: cm, err = crypt.NewStandardConsulConfigManager(endpoints)
  - id: vr-secret
    url: https://raw.githubusercontent.com/spf13/viper/0b6c29e0b76b872a5ee00e4d167f4b16893ca975/remote/remote.go
    title: viper v1.21.0 remote.go
    published: null
    accessed: '2026-12-29'
    quote: if rp.SecretKeyring() != "" {
  - id: vr-store
    url: https://raw.githubusercontent.com/sagikazarmark/crypt/ac0098cec0945959c672d9d91125c829f7115fe4/config/config.go
    title: crypt v0.31.0 config/config.go
    published: null
    accessed: '2026-12-29'
    quote: store, err := natskv.New(machines)
  - id: vr-connect
    url: https://raw.githubusercontent.com/sagikazarmark/crypt/ac0098cec0945959c672d9d91125c829f7115fe4/backend/natskv/natskv.go
    title: crypt v0.31.0 backend/natskv/natskv.go
    published: null
    accessed: '2026-12-29'
    quote: nc, err := nats.Connect(strings.Join(machines[:], ","))
  - id: vr-client
    url: https://raw.githubusercontent.com/nats-io/nats.go/0ed86479d3bba865a373afcc8e7fa34538e4d0f0/nats.go
    title: nats.go v1.45.0 nats.go
    published: null
    accessed: '2026-12-29'
    quote: nc.conn = tls.Client(nc.conn, tlsCopy)
  - id: module-floor-2
    url: https://raw.githubusercontent.com/spf13/viper/0b6c29e0b76b872a5ee00e4d167f4b16893ca975/remote/go.mod
    title: viper v1.21.0 go.mod
    published: null
    accessed: '2026-12-29'
    quote: go 1.23.8
  - id: vr-viper
    url: https://raw.githubusercontent.com/spf13/viper/0b6c29e0b76b872a5ee00e4d167f4b16893ca975/remote/go.mod
    title: viper v1.21.0 go.mod
    published: null
    accessed: '2026-12-29'
    quote: github.com/spf13/viper v1.21.0
  - id: vr-reader
    url: https://raw.githubusercontent.com/spf13/viper/394040caccbdf5821fa6839386a35f0fb1b1ee9e/remote.go
    title: viper v1.21.0 remote.go
    published: null
    accessed: '2026-12-29'
    quote: reader, err := RemoteConfig.Get(provider)
  - id: vr-register
    url: https://raw.githubusercontent.com/spf13/viper/0b6c29e0b76b872a5ee00e4d167f4b16893ca975/remote/remote.go
    title: viper v1.21.0 remote.go
    published: null
    accessed: '2026-12-29'
    quote: viper.RemoteConfig = &remoteConfigProvider{}
  - id: vr-nats
    url: https://raw.githubusercontent.com/spf13/viper/394040caccbdf5821fa6839386a35f0fb1b1ee9e/remote.go
    title: viper v1.21.0 remote.go
    published: null
    accessed: '2026-12-29'
    quote: nats requires nats://ip:port
  - id: vr-supplier
    url: https://raw.githubusercontent.com/spf13/viper/0b6c29e0b76b872a5ee00e4d167f4b16893ca975/remote/go.mod
    title: viper v1.21.0 go.mod
    published: null
    accessed: '2026-12-29'
    quote: github.com/sagikazarmark/crypt v0.31.0
  - id: vr-backend
    url: https://raw.githubusercontent.com/spf13/viper/0b6c29e0b76b872a5ee00e4d167f4b16893ca975/remote/go.mod
    title: viper v1.21.0 go.mod
    published: null
    accessed: '2026-12-29'
    quote: github.com/nats-io/nats.go v1.45.0
  - id: vr-check
    url: https://raw.githubusercontent.com/nats-io/nats.go/0ed86479d3bba865a373afcc8e7fa34538e4d0f0/nats.go
    title: nats.go v1.45.0 nats.go
    published: null
    accessed: '2026-12-29'
    quote: err := nc.processExpectedInfo()
  - id: vr-dispatch
    url: https://raw.githubusercontent.com/nats-io/nats.go/0ed86479d3bba865a373afcc8e7fa34538e4d0f0/nats.go
    title: nats.go v1.45.0 nats.go
    published: null
    accessed: '2026-12-29'
    quote: return nc.checkForSecure()
  - id: vr-upgrade
    url: https://raw.githubusercontent.com/nats-io/nats.go/0ed86479d3bba865a373afcc8e7fa34538e4d0f0/nats.go
    title: nats.go v1.45.0 nats.go
    published: null
    accessed: '2026-12-29'
    quote: "if nc.info.TLSRequired && !o.Secure {\n\t\t// Switch to Secure since server needs TLS.\n\t\to.Secure = true"
  - id: vr-ssl
    url: https://raw.githubusercontent.com/nats-io/nats.go/0ed86479d3bba865a373afcc8e7fa34538e4d0f0/nats.go
    title: nats.go v1.45.0 nats.go
    published: null
    accessed: '2026-12-29'
    quote: "// Need to rewrap with bufio\n\t\tif err := nc.makeTLSConn(); err != nil {"
  - id: vr-config
    url: https://raw.githubusercontent.com/nats-io/nats.go/0ed86479d3bba865a373afcc8e7fa34538e4d0f0/nats.go
    title: nats.go v1.45.0 nats.go
    published: null
    accessed: '2026-12-29'
    quote: tlsCopy := &tls.Config{}
  - id: vr-server
    url: https://raw.githubusercontent.com/nats-io/nats.go/0ed86479d3bba865a373afcc8e7fa34538e4d0f0/nats.go
    title: nats.go v1.45.0 nats.go
    published: null
    accessed: '2026-12-29'
    quote: tlsCopy.ServerName = h
  - id: vr-tls
    url: https://raw.githubusercontent.com/nats-io/nats.go/0ed86479d3bba865a373afcc8e7fa34538e4d0f0/nats.go
    title: nats.go v1.45.0 nats.go
    published: null
    accessed: '2026-12-29'
    quote: if err := conn.Handshake(); err != nil {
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

The Viper remote module delegates configured network key-value stores to the crypt module.
