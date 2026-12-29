---
schema_version: 3
description: Microsoft Windows App connects Windows users to desktops and apps hosted in Azure Virtual Desktop.
description_source: https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/a948c4ea1c7b9cab884f1f5813fcc145f2c1bc58/articles/virtual-desktop/connect-azure-virtual-desktop.md
latest_known_version: 2.0.1750.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9N1F85V9T8BN%2C9NSGM705MQWC%2C9N97ZCKPD60Q%2C9WZDNCRFJ4MV%2C9PF9RTKMMQ69%2C9NSWT3NTD9L1%2C9NZTWSQNTD0S%2C9NT1R1C2HH7J%2C9P3CP9G025RM%2C9PMK584KQVC2&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9N1F85V9T8BN
distributions:
  - platform: windows
    store: microsoft-store
    id: 9N1F85V9T8BN
    url: https://apps.microsoft.com/detail/9N1F85V9T8BN?hl=en-US&gl=US
id: microsoft-corp-windows-app
name: Windows App (Windows)
kind: app
ecosystem: desktop-apps
vendor: Microsoft Corp.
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
summary: Microsoft’s post-quantum roadmap leaves the default key exchange for Windows App remote sessions on Windows unverified.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://apps.microsoft.com/detail/9N1F85V9T8BN?hl=en-US&gl=US
priority: high
dependencies:
  - target: tool/schannel
    constraint: Possible TLS in Windows App remote sessions configured for Enhanced RDP Security using the Windows security provider.
    basis: inferred
    usage: possible
    phase: runtime
    source: https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-rdpbcgr/592a0337-dc91-4de3-a901-e1829665291d
---

Microsoft’s post-quantum roadmap leaves the default key exchange for Windows App remote sessions on Windows unverified.
