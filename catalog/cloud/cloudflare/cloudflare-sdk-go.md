---
schema_version: 1
id: "cloudflare-sdk-go"
name: "Cloudflare Go SDK default HTTP transport"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "Go 1.24"
  algorithm: "X25519MLKEM768"
  note: ""
  sources:
    - url: "https://go.dev/doc/go1.24"
      title: "Go 1.24 Release Notes - The Go Programming Language"
      published: null
      accessed: "2026-12-03"
      quote: "X25519MLKEM768 key exchange mechanism is now supported and is enabled by default when Config.CurvePreferences is nil."
    - url: "https://raw.githubusercontent.com/cloudflare/cloudflare-go/main/internal/requestconfig/requestconfig.go"
      title: "Cloudflare Go SDK default HTTP client"
      published: null
      accessed: "2026-12-03"
      quote: "HTTPClient: http.DefaultClient,"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Keep the Go SDK default HTTP client and use a Go runtime with hybrid TLS enabled."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://go.dev/doc/go1.24"
docs_title: "Go 1.24 Release Notes - The Go Programming Language"
how_to_check: "Keep the Go SDK default HTTP client and use a Go runtime with hybrid TLS enabled."
effective: "Go 1.24"
---

Keep the Go SDK default HTTP client and use a Go runtime with hybrid TLS enabled.
