---
schema_version: 1
id: "schannel"
name: "Schannel"
kind: "software"
ecosystem: "tool"
vendor: "Microsoft"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "Enable a supported Schannel group on updated 24H2, 25H2 or Server 2025; Microsoft separately lists Insider build floors."
  sources:
    - url: "https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later"
      title: "TLS Supported Groups in Windows 11 versions 24H2, Windows Server 2025, and later - Win32 apps | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "These groups are disabled by default"
    - url: "https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619"
      title: "Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon"
      published: "2026-11-17"
      accessed: "2026-12-03"
      quote: "Support in Windows 11 24H2 and later, as well as Windows Server 2025"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "The October 2026 security update supports PQ TLS authentication with a suitable certificate."
  sources:
    - url: "https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619"
      title: "Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon"
      published: "2026-11-17"
      accessed: "2026-12-03"
      quote: "With the October 2026 security update, Windows expands that foundation with pure post-quantum key exchange and authentication."
    - url: "https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619"
      title: "Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon"
      published: "2026-11-17"
      accessed: "2026-12-03"
      quote: "X.509 certificates using ML-DSA"
summary: "Check Windows servicing level and the supported-groups policy."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "techcommunity.microsoft.com"
statements:
  - url: "https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619"
    title: "Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community Hub"
    publisher: "Microsoft"
    published: "2026-11-17"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "With the October 2026 security update, Windows expands that foundation with pure post-quantum key exchange and authentication."
---

Check Windows servicing level and the supported-groups policy.

## Official statements

- [Preparing for a Post-Quantum Future with TLS in Windows &#124; Microsoft Community Hub](<https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619>) · 2026-11-17
