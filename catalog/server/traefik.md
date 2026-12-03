---
schema_version: 1
id: "traefik"
name: "Traefik"
kind: "server"
ecosystem: "server"
vendor: "Traefik Labs"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "2.11.26 / 3.4.2"
  algorithm: "X25519MLKEM768"
  note: "inherits from: go-crypto-tls >= 1.24 with unset curvePreferences; threshold derived from the tagged builds."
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
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The release’s TLS signature selection and matching credentials were not established."
  sources: []
summary: "Check both the bundled Go version and the TLS options on the router."
last_verified: "2026-12-03"
confidence: "primary"
---

Check both the bundled Go version and the TLS options on the router.
