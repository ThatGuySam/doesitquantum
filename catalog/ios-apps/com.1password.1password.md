---
schema_version: 3
description: 1Password is a password manager for credentials and other secrets.
description_source: https://1password.com/downloads/
latest_known_version: 8.12.48
latest_known_version_source: https://itunes.apple.com/lookup?id=1668000334,1205990992,1096918571,1137397744,1511601750,363590051,382775642&country=us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The first-party clients use public-key cryptography when connecting to 1Password service endpoints.
aliases: []
registry: app-store/1511601750
distributions:
  - platform: ios
    store: app-store
    id: "1511601750"
    url: https://apps.apple.com/us/app/1password-password-manager/id1511601750?uo=4
id: com.1password.1password
name: 1Password for iOS
kind: app
priority: high
ecosystem: ios-apps
vendor: 1Password
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: pq-default
  since_version: null
  algorithm: X25519MLKEM768
  note: Current first-party clients negotiate hybrid TLS key exchange with 1Password’s service endpoints by default. Minimum client versions are unverified.
  sources:
    - url: https://1password.com/blog/post-quantum-tls-without-code-changes
      title: How we deployed post-quantum TLS without any code changes
      quote: Our first-party clients and endpoints now negotiate that hybrid group.
      accessed: 2026-12-10
      published: 2026-09-21
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: 1Password’s first-party apps use hybrid post-quantum TLS key exchange for connections to 1Password service endpoints.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://1password.com/downloads/
---

1Password’s first-party apps use hybrid post-quantum TLS key exchange for connections to 1Password service endpoints.
