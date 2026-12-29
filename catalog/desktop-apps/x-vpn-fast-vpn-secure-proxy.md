---
schema_version: 3
description: "X-VPN offers VPN and proxy services on Windows."
description_source: https://apps.microsoft.com/detail/9PKL3H9LWMB7?hl=en-US&gl=US
latest_known_version: 30.2.1.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9PCTGDFXVZLJ%2C9N7F2SM5D1LR%2C9MZ95KL8MR0L%2C9NM4T8B9JQZ1%2C9N1SV6841F0B%2C9PKL3H9LWMB7%2C9NRX63209R7B%2C9WZDNCRDK3WP%2C9WZDNCRFJ3PZ%2C9N4JH8NGJR9B&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9PKL3H9LWMB7
distributions:
  - platform: windows
    store: microsoft-store
    id: 9PKL3H9LWMB7
    url: https://apps.microsoft.com/detail/9PKL3H9LWMB7?hl=en-US&gl=US
id: x-vpn-fast-vpn-secure-proxy
name: "X-VPN: Fast VPN & Secure Proxy"
kind: app
ecosystem: desktop-apps
vendor: LIGHTNINGLINK NETWORKS PTE. LTD.
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-pq
  since_version: null
  algorithm: null
  note: X-VPN says its Windows post-quantum tunnel is exclusive to the website download. The ranked Microsoft Store build is excluded.
  sources:
    - id: xvpn-store
      url: https://xvpn.io/help-center/what-is-post-quantum-encryption
      title: What Is Post-quantum Encryption and How Does It Work?
      published: null
      quote: Post-quantum Encryption on Windows and macOS is only available in the X-VPN app downloaded directly from our official website.
      accessed: 2026-12-10
    - id: xvpn-direct
      url: https://xvpn.io/resources/post-quantum-cryptography-x-vpn-security
      title: "Post-Quantum Cryptography: How X-VPN Prepares for Security"
      published: 2026-01-09
      quote: When you turn on Post-Quantum Encryption and connect using Talaria or Everest TLS
      accessed: 2026-12-10
  platform_evidence:
    - platform: windows
      status: not-pq
      note: Microsoft Store build excluded by vendor.
      source_refs:
        - xvpn-store
    - platform: variant:direct-download
      status: pq-opt-in
      note: Enable the setting and select Talaria or Everest TLS. Applies to direct Windows and macOS distributions.
      source_refs:
        - xvpn-direct
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: X-VPN says its Windows post-quantum tunnel is exclusive to the website download.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://apps.microsoft.com/detail/9PKL3H9LWMB7?hl=en-US&gl=US
priority: high
statements:
  - url: https://xvpn.io/resources/post-quantum-cryptography-x-vpn-security
    title: "Post-Quantum Cryptography: How X-VPN Prepares for Security"
    published: 2026-01-09
    quote: When you turn on Post-Quantum Encryption and connect using Talaria or Everest TLS
    accessed: 2026-12-10
    kind: documentation
    publisher: X-VPN
  - url: https://xvpn.io/help-center/what-is-post-quantum-encryption
    title: What Is Post-quantum Encryption and How Does It Work?
    published: null
    quote: Post-quantum Encryption on Windows and macOS is only available in the X-VPN app downloaded directly from our official website.
    accessed: 2026-12-10
    kind: documentation
    publisher: X-VPN
statement_hosts:
  - xvpn.io
---

X-VPN says its Windows post-quantum tunnel is exclusive to the website download.

## Official statements

- [Post-Quantum Cryptography: How X-VPN Prepares for Security](<https://xvpn.io/resources/post-quantum-cryptography-x-vpn-security>) · 2026-01-09
- [What Is Post-quantum Encryption and How Does It Work?](<https://xvpn.io/help-center/what-is-post-quantum-encryption>) · read 2026-12-10
