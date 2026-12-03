---
schema_version: 1
id: "iis"
name: "IIS"
kind: "server"
ecosystem: "server"
vendor: "Microsoft"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-opt-in"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "inherits from: schannel on supported Windows releases with hybrid groups enabled."
  sources:
    - url: "https://learn.microsoft.com/en-us/iis/manage/configuring-security/how-to-set-up-ssl-on-iis"
      title: "How to Set Up SSL on IIS 7 or later | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "HTTP.sys looks in its SSL configuration"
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
  note: "inherits from: schannel with a suitable HTTPS binding and certificate."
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
summary: "Check the Windows build, Schannel policy and HTTP.sys certificate binding."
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

Check the Windows build, Schannel policy and HTTP.sys certificate binding.

## Official statements

- [Preparing for a Post-Quantum Future with TLS in Windows &#124; Microsoft Community Hub](<https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619>) · 2026-11-17
