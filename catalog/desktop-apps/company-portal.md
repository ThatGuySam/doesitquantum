---
schema_version: 3
description: Microsoft Company Portal lets employees install Windows apps their organization makes available through Intune.
description_source: https://raw.githubusercontent.com/MicrosoftLearning/MD-102T00-Microsoft-365-Endpoint-Administrator/12a195277af42a5d1a39e6e66d88dcdd67a4cef7/Instructions/Labs/Lab03-Applications.md
latest_known_version: 11.2.2044.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9PCTGDFXVZLJ%2C9N7F2SM5D1LR%2C9MZ95KL8MR0L%2C9NM4T8B9JQZ1%2C9N1SV6841F0B%2C9PKL3H9LWMB7%2C9NRX63209R7B%2C9WZDNCRDK3WP%2C9WZDNCRFJ3PZ%2C9N4JH8NGJR9B&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9WZDNCRFJ3PZ
distributions:
  - platform: windows
    store: microsoft-store
    id: 9WZDNCRFJ3PZ
    url: https://apps.microsoft.com/detail/9WZDNCRFJ3PZ?hl=en-US&gl=US
id: company-portal
name: Company Portal
kind: app
ecosystem: desktop-apps
vendor: Microsoft Corporation
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: First-party sources checked 2026-12-10. The build’s default post-quantum key exchange remains unverified.
  sources:
    - id: microsoft-2026
      url: https://www.microsoft.com/en-us/security/blog/2026/06/30/microsoft-advances-quantum-safe-security-as-the-risk-timeline-shifts/
      title: Accelerating the quantum-safe timeline
      published: 2026-06-30
      quote: we are acting on this shift by bringing our quantum-safe timeline forward
      accessed: 2026-12-10
    - id: microsoft-2025
      url: https://www.microsoft.com/en-us/security/blog/2025/08/20/quantum-safe-security-progress-towards-next-generation-cryptography/
      title: "Quantum-safe security: Progress towards next-generation cryptography"
      published: 2025-08-20
      quote: we previewed PQC capabilities for Windows Insiders and Linux
      accessed: 2026-12-10
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Microsoft describes a company-wide migration to post-quantum cryptography. The default key exchange for Company Portal enrollment on Windows remains unverified.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://apps.microsoft.com/detail/9WZDNCRFJ3PZ?hl=en-US&gl=US
priority: high
dependencies:
  - target: tool/schannel
    basis: inferred
    phase: runtime
    usage: possible
    constraint: Store 11.2.2044.0, Windows HTTPS connections for device enrollment and service access when using native Windows APIs
    source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9WZDNCRFJ3PZ&market=US&languages=en-us
---

Microsoft describes a company-wide migration to post-quantum cryptography. The default key exchange for Company Portal enrollment on Windows remains unverified.
