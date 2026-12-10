---
schema_version: 3
description: The Go standard library HTTP transport uses crypto/tls for HTTPS on the default TLS connection path.
description_source: https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/transport.go
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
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
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/transport.go
      title: Go standard HTTP transport upstream source
      published: null
      accessed: 2026-12-10
      quote: tls.Client(plainConn, cfg)
signatures:
  status: unknown
  algorithm: null
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/net/http/transport.go
      title: Go standard HTTP transport upstream source
      published: null
      accessed: 2026-12-10
      quote: tls.Client(plainConn, cfg)
summary: The Go standard library HTTP transport uses crypto/tls for HTTPS on the default TLS connection path.
last_verified: 2026-12-10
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
