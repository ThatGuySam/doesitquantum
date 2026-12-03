---
schema_version: 1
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
last_verified: "2026-12-03"
confidence: "primary"
---

When FrankenPHP terminates HTTPS itself, its bundled Caddy server offers hybrid TLS key exchange to compatible clients by default.
