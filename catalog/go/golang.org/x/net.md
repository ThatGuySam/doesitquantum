---
schema_version: 3
description: This repository holds supplementary Go networking packages.
description_source: https://pkg.go.dev/golang.org/x/net
latest_known_version: v0.65.0
latest_known_version_source: https://proxy.golang.org/golang.org/x/net/@latest
latest_known_version_checked: 2026-12-30
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/golang.org/x/net
id: "golang.org/x/net"
name: "golang.org/x/net"
kind: "package"
ecosystem: "go"
vendor: "Go project"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Go recommends http.Transport in place of the deprecated http2.Transport. The HTTP/2 transport uses tls.Dial unless a custom TLS dialer is set. Go 1.26 enables SecP256r1MLKEM768 and SecP384r1MLKEM1024 by default. Check the Go version, TLS configuration and peer."
  sources:
    - url: "https://github.com/golang/net"
      title: "golang/net repository description"
      published: null
      accessed: "2026-12-03"
      quote: "[mirror] Go supplementary network libraries"
    - url: https://pkg.go.dev/golang.org/x/net@v0.65.0/http2
      title: "Go x/net v0.65.0 HTTP/2 transport"
      published: null
      accessed: "2026-12-21"
      quote: "If DialTLSContext and DialTLS is nil, tls.Dial is used."
    - url: https://go.dev/doc/go1.26
      title: "Go 1.26 TLS defaults"
      published: null
      accessed: "2026-12-21"
      quote: "The hybrid SecP256r1MLKEM768 and SecP384r1MLKEM1024 post-quantum key exchanges are now enabled by default."
    - url: https://raw.githubusercontent.com/golang/net/v0.65.0/http2/transport_common.go
      title: "Go x/net v0.65.0 HTTP/2 Transport declaration"
      published: null
      accessed: 2026-12-30
      quote: "Deprecated: Use [http.Transport] instead.\ntype Transport struct {"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Go 1.27 supports ML-DSA signatures in TLS 1.3. Check the HTTP/2 dialer, Go version and peer certificate."
  sources:
    - url: "https://github.com/golang/net"
      title: "golang/net repository description"
      published: null
      accessed: "2026-12-03"
      quote: "[mirror] Go supplementary network libraries"
    - url: https://pkg.go.dev/golang.org/x/net@v0.65.0/http2
      title: "Go x/net v0.65.0 HTTP/2 transport"
      published: null
      accessed: "2026-12-21"
      quote: "If DialTLSContext and DialTLS is nil, tls.Dial is used."
    - url: https://go.dev/doc/go1.27
      title: "Go 1.27 TLS signatures"
      published: null
      accessed: "2026-12-21"
      quote: "crypto/tls now supports ML-DSA signatures in TLS 1.3"
summary: "The x/net HTTP/2 transport uses Go’s tls.Dial unless the application supplies its own TLS dialer. The selected dialer and peer determine the handshake algorithms."
last_verified: "2026-12-30"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/golang/net
    title: golang/net repository description
    published: null
    accessed: '2026-12-03'
    quote: '[mirror] Go supplementary network libraries'
    id: key-exchange-1
  - url: https://github.com/golang/net
    title: golang/net repository description
    published: null
    accessed: '2026-12-03'
    quote: '[mirror] Go supplementary network libraries'
    id: signatures-1
scopes:
  - id: tls
    label: HTTP/2 or WebSocket TLS endpoints
    operation: tls
    plane: data
    applies_when: The application connects over HTTPS using the HTTP/2 transport in golang.org/x/net.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from Go crypto/tls in HTTP/2 and other network packages.
        source_refs:
          - key-exchange-1
      - role: server
        capability: key_exchange
        status: unknown
        note: Inherits from Go crypto/tls in HTTP/2 and other network packages.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: go/golang.org/x/crypto
    constraint: v0.61.0
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/net/@v/v0.65.0.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.51.0
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/net/@v/v0.65.0.mod
    basis: declared
  - target: go/golang.org/x/term
    constraint: v0.49.0
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/net/@v/v0.65.0.mod
    basis: declared
  - target: go/golang.org/x/text
    constraint: v0.45.0
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/net/@v/v0.65.0.mod
    basis: declared
---

The x/net HTTP/2 transport uses Go’s tls.Dial unless the application supplies its own TLS dialer. The selected dialer and peer determine the handshake algorithms.
