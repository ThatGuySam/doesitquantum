---
schema_version: 3
description: The Go standard library HTTP transport uses crypto/tls for HTTPS on the default TLS connection path.
description_source: https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/transport.go
latest_known_version: 1.27.5
latest_known_version_source: https://go.dev/dl/?mode=json
latest_known_version_checked: 2026-12-29
status_changed: 2026-12-10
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
  status: unknown
  algorithm: null
  note: Go 1.26 enabled SecP256r1MLKEM768 and SecP384r1MLKEM1024 by default in crypto/tls. The configuration and peer determine the negotiated group.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/transport.go
      title: Go standard HTTP transport upstream source
      published: null
      accessed: 2026-12-10
      quote: tls.Client(plainConn, cfg)
    - url: https://go.dev/doc/go1.26
      title: Go 1.26 release notes on TLS defaults
      published: null
      accessed: 2026-12-27
      quote: "The hybrid SecP256r1MLKEM768 and SecP384r1MLKEM1024 post-quantum key exchanges are now enabled by default."
signatures:
  status: unknown
  algorithm: null
  note: Go 1.27 supports ML-DSA signatures in TLS 1.3. The certificate and peer determine what is used.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/transport.go
      title: Go standard HTTP transport upstream source
      published: null
      accessed: 2026-12-10
      quote: tls.Client(plainConn, cfg)
    - url: https://go.dev/doc/go1.27
      title: Go 1.27 release notes on TLS signatures
      published: null
      accessed: 2026-12-27
      quote: "crypto/tls now supports ML-DSA signatures in TLS 1.3"
summary: The Go standard library HTTP transport uses crypto/tls for HTTPS on the default TLS connection path.
last_verified: 2026-12-27
confidence: primary
dependencies:
  - target: go/crypto/tls
    basis: declared
    phase: runtime
    usage: possible
    constraint: Go 1.27.5 default Transport TLS path
    source: https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/transport.go
---

The Go standard library HTTP transport uses crypto/tls for HTTPS on the default TLS connection path.
