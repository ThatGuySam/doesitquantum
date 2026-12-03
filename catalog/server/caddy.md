---
schema_version: 1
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
last_verified: "2026-12-03"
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
---

Use the stock curve list and check the Go version in custom Caddy builds.

## Official statements

- [Caddy 2.10.0 release notes](<https://github.com/caddyserver/caddy/releases/tag/v2.10.0>) · 2025-04-18
