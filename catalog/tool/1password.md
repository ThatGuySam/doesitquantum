---
schema_version: 3
description: 1Password is a password manager for storing credentials and other secrets.
description_source: https://1password.com/password-manager/
latest_known_version: 8.12.50-18 (macOS)
latest_known_version_source: https://releases.1password.com/mac/
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "1password"
name: "1Password"
kind: "app"
ecosystem: "tool"
vendor: "1Password"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "Scope is web-app transport with a compatible browser; the vault-sharing and native-client minimum versions are unverified."
  sources:
    - url: "https://1password.com/blog/post-quantum-cryptography"
      title: "A first step toward post-quantum security | 1PasswordCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon"
      published: "2026-03-31"
      accessed: "2026-12-03"
      quote: "hybrid post-quantum key exchange (X25519MLKEM768) for all 1Password web application connections."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The web-app TLS announcement does not establish PQ signatures for vaults or client updates."
  sources: []
summary: "Treat web transport and the stored vault as separate encryption layers."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "1password.com"
statements:
  - url: "https://1password.com/blog/post-quantum-cryptography"
    title: "1Password post-quantum cryptography"
    published: "2026-03-31"
    accessed: "2026-12-03"
    quote: "With this launch, 1Password now supports hybrid post-quantum key exchange (X25519MLKEM768) for all 1Password web application connections."
    publisher: "1Password"
    kind: "announcement"
headline_scope: tls
scope_sources:
  - url: https://1password.com/blog/post-quantum-cryptography
    title: A first step toward post-quantum security | 1PasswordCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon
    published: '2026-03-31'
    accessed: '2026-12-03'
    quote: hybrid post-quantum key exchange (X25519MLKEM768) for all 1Password web application connections.
    id: key-exchange-1
scopes:
  - id: tls
    label: 1Password web application HTTPS
    operation: tls
    plane: data
    applies_when: 1Password’s documented web application connections with a compatible client. Stored vault encryption is a separate operation.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        note: Scope is web-app transport with a compatible browser; the vault-sharing and native-client minimum versions are unverified.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Treat web transport and the stored vault as separate encryption layers.

## Official statements

- [1Password post-quantum cryptography](<https://1password.com/blog/post-quantum-cryptography>) · 2026-03-31
