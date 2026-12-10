---
schema_version: 3
description: 1Password is a password manager for storing credentials and other secrets.
description_source: https://1password.com/password-manager/
latest_known_version: 8.12.50-18 (macOS)
latest_known_version_source: https://releases.1password.com/mac/
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "1password"
name: 1Password web app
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
  status: not-pq
  since_version: null
  algorithm: null
  note: "Headline scope is web-app TLS: 1Password says publicly trusted PQ certificate authorities are not yet available, so its web server authentication stays classical. Separately, 1Password 8.12.44 and later create ML-DSA passkeys when the website (relying party) supports ML-DSA (creation not yet on iOS or the native macOS autofill extension), and hybrid ML-DSA/Ed25519 SSH signatures are targeted for Q1 2027."
  sources:
    - url: https://1password.com/blog/what-nsas-post-quantum-guidance-means-for-1password-customers
      title: What NSA's post-quantum guidance means for 1Password customers
      published: 2026-12-04
      accessed: 2026-12-09
      quote: Publicly trusted post-quantum certificate authorities aren’t available for the web yet.
    - url: https://1password.com/blog/what-nsas-post-quantum-guidance-means-for-1password-customers
      title: What NSA's post-quantum guidance means for 1Password customers
      published: 2026-12-04
      accessed: 2026-12-09
      quote: We’re working on support for those signatures in 1Password, with a target of Q1 2027.
    - url: https://1password.com/blog/post-quantum-passkeys
      title: Launching post-quantum safe passkeys
      published: 2026-10-20
      accessed: 2026-12-09
      quote: Starting on version 8.12.44, 1Password will support using the post-quantum safe algorithm, ML-DSA, for passkeys.
    - url: https://1password.com/blog/post-quantum-passkeys
      title: Launching post-quantum safe passkeys
      published: 2026-10-20
      accessed: 2026-12-09
      quote: Remember that both sides have to understand the same algorithm, so we will only create these keys for websites that support ML-DSA for passkeys.
summary: "Web-app TLS uses hybrid ML-KEM with classical certificates; passkeys use ML-DSA only on sites that support it (8.12.44+); SSH keys stay classical until the Q1 2027 target."
last_verified: "2026-12-09"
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
dependencies:
  - basis: bundled-observed
    constraint: 24.22.1
    source: https://downloads.1password.com/mac/1Password-8.12.48-aarch64.zip
    target: runtime/nodejs
    usage: possible
  - basis: bundled-observed
    constraint: "*"
    source: https://downloads.1password.com/mac/1Password-8.12.48-aarch64.zip
    target: tool/boringssl
    usage: possible
---

Treat web transport and the stored vault as separate encryption layers.

## Official statements

- [1Password post-quantum cryptography](<https://1password.com/blog/post-quantum-cryptography>) · 2026-03-31
