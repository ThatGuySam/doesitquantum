---
schema_version: 3
description: Mullvad provides a VPN service and client software.
description_source: https://mullvad.net/en/blog/mullvad-review-of-2025
latest_known_version: "2026.6"
latest_known_version_source: https://github.com/mullvad/mullvadvpn-app/releases
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "mullvad"
name: "Mullvad VPN"
kind: "software"
ecosystem: "vpn"
vendor: "Mullvad"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "2024.1 (Linux)"
  algorithm: "WireGuard + ML-KEM and HQC (earlier releases used Classic McEliece)"
  note: "The official apps negotiate a post-quantum preshared key with a Mullvad relay and mix it into the WireGuard handshake by default. An explicit Off setting disables it. Earlier catalog scope and release details include Linux 2024.1 / macOS 2024.5 / Windows 2025.2 / Android 2025.8 / iOS app 2025.9."
  sources:
    - url: "https://mullvad.net/en/blog/mullvad-review-of-2025"
      title: "Mullvad Review of 2025"
      published: "2025-12-30"
      accessed: "2026-12-03"
      quote: "All apps across all platforms now have WireGuard with quantum-resistance enabled by default."
    - url: "https://mullvad.net/en/blog/2025/1/9/quantum-resistant-tunnels-are-now-the-default-on-desktop"
      title: "Quantum-resistant tunnels are now the default on desktop"
      published: "2025-01-09"
      accessed: "2026-12-03"
      quote: "The 2025.2 desktop release enables quantum-resistant WireGuard tunnels by default on Windows."
    - url: "https://github.com/mullvad/mullvadvpn-app/blob/main/CHANGELOG.md"
      title: "Mullvad VPN desktop changelog"
      published: null
      accessed: "2026-12-03"
      quote: 'Enable quantum-resistant tunnels by default (when set to `auto`).'
    - url: "https://github.com/mullvad/mullvadvpn-app/blob/main/android/CHANGELOG.md"
      title: "Mullvad VPN Android changelog"
      published: null
      accessed: "2026-12-03"
      quote: 'Enable quantum-resistant tunnels by default (when set to `Automatic`).'
    - url: "https://github.com/mullvad/mullvadvpn-app/blob/main/ios/CHANGELOG.md"
      title: "Mullvad VPN iOS changelog"
      published: null
      accessed: "2026-12-03"
      quote: 'Quantum-resistant tunnel setting is now on by default through the "Automatic" setting.'
    - url: "https://github.com/mullvad/mullvadvpn-app/blob/main/talpid-tunnel-config-client/src/lib.rs"
      title: "Mullvad WireGuard tunnel configuration client"
      published: null
      accessed: "2026-12-03"
      quote: "Decapsulate HQC and mix into PSK"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "The WireGuard tunnel handshake authenticates peers using static Diffie-Hellman keys. App signing and API TLS are outside this assessment."
  sources:
    - url: "https://www.wireguard.com/protocol/"
      title: "Protocol & Cryptography - WireGuard"
      published: null
      accessed: "2026-12-03"
      quote: "Noise_IKpsk2_25519_ChaChaPoly_BLAKE2s"
summary: "Official Mullvad apps use a post-quantum key exchange by default for WireGuard tunnels to Mullvad relays."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "mullvad.net"
statements:
  - url: "https://mullvad.net/en/blog/mullvad-review-of-2025"
    title: "Mullvad Review of 2025 | Mullvad VPN"
    publisher: "Mullvad"
    published: "2025-12-30"
    accessed: "2026-12-03"
    kind: "status"
    quote: "All apps across all platforms now have WireGuard with quantum-resistance enabled by default."
  - url: "https://mullvad.net/en/blog/2025/1/9/quantum-resistant-tunnels-are-now-the-default-on-desktop"
    title: "Quantum-resistant tunnels are now the default on desktop"
    publisher: "Mullvad"
    published: "2025-01-09"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "The 2025.2 desktop release enables quantum-resistant WireGuard tunnels by default on Windows."
headline_scope: app-to-relay
scope_sources:
  - id: app-defaults
    url: https://mullvad.net/en/blog/mullvad-review-of-2025
    title: Mullvad Review of 2025
    quote: All apps across all platforms now have WireGuard with quantum-resistance enabled by default.
    published: 2025-12-30
    accessed: 2026-12-03
  - id: desktop-default
    url: https://mullvad.net/en/blog/2025/1/9/quantum-resistant-tunnels-are-now-the-default-on-desktop
    title: Quantum-resistant tunnels are now the default on desktop
    quote: The 2025.2 desktop release enables quantum-resistant WireGuard tunnels by default on Windows.
    published: 2025-01-09
    accessed: 2026-12-03
scopes:
  - id: app-to-relay
    label: App to relay
    operation: vpn-tunnel
    plane: data
    applies_when: Mullvad’s official app connects to a compatible Mullvad relay with the default tunnel setting.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - app-defaults
      - desktop-default
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - app-defaults
          - desktop-default
        note: The official apps enable quantum-resistant WireGuard tunnels by default.
        since_version: Linux 2024.1 / macOS 2024.5 / Windows 2025.2 / Android 2025.8 / iOS app 2025.9
        algorithm: WireGuard + ML-KEM and HQC (earlier releases used Classic McEliece)
      - role: server
        capability: key_exchange
        status: needs-info
        basis: primary
        source_refs:
          - app-defaults
          - desktop-default
        note: Mullvad documents a working relay path with its official apps. The cited releases give app defaults without defining the default across the relay fleet.
        since_version: null
        algorithm: WireGuard + ML-KEM and HQC (earlier releases used Classic McEliece)
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Official Mullvad apps use a post-quantum key exchange by default for WireGuard tunnels to Mullvad relays.

Look for the Quantum resistance indicator while connected. This assessment covers the official apps' tunnel setup. Generic WireGuard configurations, the Mullvad API, and traffic beyond the VPN tunnel have separate security properties.

## Official statements

- [Mullvad Review of 2025 &#124; Mullvad VPN](<https://mullvad.net/en/blog/mullvad-review-of-2025>) · 2025-12-30
- [Quantum-resistant tunnels are now the default on desktop](<https://mullvad.net/en/blog/2025/1/9/quantum-resistant-tunnels-are-now-the-default-on-desktop>) · 2025-01-09
