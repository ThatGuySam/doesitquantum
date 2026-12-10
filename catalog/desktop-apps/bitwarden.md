---
schema_version: 3
description: Bitwarden is a password manager that stores and shares credentials.
description_source: https://bitwarden.com/help/bitwarden-security-white-paper/
latest_known_version: 2026.11.0
latest_known_version_source: https://github.com/bitwarden/clients/releases
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases:
  - tool/bitwarden
registry: mac-app-store/1352778147
distributions:
  - platform: macos
    store: mac-app-store
    id: "1352778147"
    url: https://apps.apple.com/us/app/bitwarden/id1352778147?platform=mac
  - platform: windows
    store: winget
    id: Bitwarden.Bitwarden
    url: https://github.com/microsoft/winget-pkgs/tree/master/manifests/b/Bitwarden/Bitwarden
  - platform: linux
    store: direct
    id: bitwarden-linux
    url: https://bitwarden.com/download/
id: bitwarden
name: Bitwarden for desktop
kind: app
priority: high
ecosystem: desktop-apps
vendor: Bitwarden
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  since_version: null
  algorithm: null
  note: Public-key encryption for sharing uses RSA-OAEP on account encryption versions 1 and 2.
  sources:
    - url: https://bitwarden.com/help/bitwarden-security-white-paper/
      title: Bitwarden Security Whitepaper | Bitwarden
      published: null
      accessed: 2026-12-03
      quote: Public-key encryption is performed using RSA in Optimal Asymmetric Encryption Padding (OAEP) mode
signatures:
  status: pq-default
  since_version: account encryption v2
  algorithm: ML-DSA-44
  note: New accounts from November 2026 use a signing key under account encryption version 2.
  sources:
    - url: https://bitwarden.com/help/bitwarden-security-white-paper/
      title: Bitwarden Security Whitepaper | Bitwarden
      published: null
      accessed: 2026-12-03
      quote: an RSA key pair for public-key encryption, and an ML-DSA-44 key pair for digital signatures.
summary: Check the account encryption version when evaluating vault signing and sharing.
last_verified: 2026-12-09
confidence: primary
upstream_url: https://bitwarden.com/download/
headline_scope: vault-encryption
scope_sources:
  - url: https://bitwarden.com/help/bitwarden-security-white-paper/
    title: Bitwarden Security Whitepaper | Bitwarden
    published: null
    accessed: 2026-12-03
    quote: Public-key encryption is performed using RSA in Optimal Asymmetric Encryption Padding (OAEP) mode
    id: key-exchange-1
  - url: https://bitwarden.com/help/bitwarden-security-white-paper/
    title: Bitwarden Security Whitepaper | Bitwarden
    published: null
    accessed: 2026-12-03
    quote: an RSA key pair for public-key encryption, and an ML-DSA-44 key pair for digital signatures.
    id: signatures-1
scopes:
  - id: vault-encryption
    label: Vault public-key wrapping and signing
    operation: vault-encryption
    plane: data
    applies_when: The documented Bitwarden account encryption version and its RSA-OAEP encryption and ML-DSA signing APIs. Browser-to-service TLS is separate.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: Public-key encryption for sharing uses RSA-OAEP on account encryption versions 1 and 2.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: pq-default
        note: New accounts from November 2026 use a signing key under account encryption version 2.
        basis: primary
        since_version: account encryption v2
        algorithm: ML-DSA-44
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - basis: bundled-observed
    constraint: 24.22.1
    source: https://github.com/bitwarden/clients/releases/download/desktop-v2026.11.0/bit-Bitwarden-2026.11.0-universal.dmg
    target: runtime/nodejs
    usage: possible
  - basis: bundled-observed
    constraint: "*"
    source: https://github.com/bitwarden/clients/releases/download/desktop-v2026.11.0/bit-Bitwarden-2026.11.0-universal.dmg
    target: tool/boringssl
    usage: possible
---

Check the account encryption version when evaluating vault signing and sharing.
