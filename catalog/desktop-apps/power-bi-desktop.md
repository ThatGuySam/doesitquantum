---
schema_version: 3
description: "Power BI Desktop lets users create and edit data models for analysis."
description_source: https://raw.githubusercontent.com/MicrosoftDocs/fabric-docs/8dfa5cc61a36f985a969629af8564ba1118f14cc/docs/fundamentals/direct-lake-power-bi-desktop.md
latest_known_version: 2.160.1233.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9NF8H0H7WMLT%2C9PF4KZ2VN4W9%2C9NXQXXLFST89%2C9MV0B5HZVK9Z%2C9NTXR16HNW1T%2C9WZDNCRDFNG7%2C9PM860492SZD%2C9NQ7512CXL7T%2C9P1J8S7CCWWT%2C9PNRBTZXMB4Z&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9NTXR16HNW1T
distributions:
  - platform: windows
    store: microsoft-store
    id: 9NTXR16HNW1T
    url: https://apps.microsoft.com/detail/9NTXR16HNW1T?hl=en-US&gl=US
id: power-bi-desktop
name: Power BI Desktop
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
summary: Microsoft’s post-quantum roadmap leaves the default key exchange for Power BI Desktop unverified. Individual data connectors can use different transports.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://apps.microsoft.com/detail/9NTXR16HNW1T?hl=en-US&gl=US
priority: high
dependencies:
  - target: tool/schannel
    constraint: Power BI Desktop HTTPS endpoints using Windows TLS. Individual connectors can have separate transport settings.
    basis: inferred
    usage: possible
    phase: runtime
    source: https://learn.microsoft.com/en-us/power-bi/enterprise/service-admin-power-bi-security
---

Microsoft’s post-quantum roadmap leaves the default key exchange for Power BI Desktop unverified. Individual data connectors can use different transports.
