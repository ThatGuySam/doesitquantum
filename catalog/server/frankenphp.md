---
schema_version: 3
description: FrankenPHP is a PHP application server built on Caddy.
description_source: https://github.com/php/frankenphp
latest_known_version: v1.14.1
latest_known_version_source: https://api.github.com/repos/php/frankenphp/releases/latest
latest_known_version_checked: 2026-12-04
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
last_verified: "2026-12-03"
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
        note: Confirmed in the stock 1.12.7 distribution, which pins Caddy 2.11.4. A custom TLS group list or a separate HTTPS proxy determines its own
          behavior.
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
---

When FrankenPHP terminates HTTPS itself, its bundled Caddy server offers hybrid TLS key exchange to compatible clients by default.
