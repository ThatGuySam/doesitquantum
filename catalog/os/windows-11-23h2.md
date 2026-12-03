---
schema_version: 1
id: "windows-11-23h2"
name: "Windows 11 23H2"
kind: "os"
ecosystem: "os"
vendor: "Microsoft"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "inherits from: schannel; Microsoft documents newer release support but the older SKU’s complete shipped group list was not established; the 23H2 x64 base client reports OpenSSH 8.6p1."
  sources:
    - url: "https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619"
      title: "Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon"
      published: "2026-11-17"
      accessed: "2026-12-03"
      quote: "Support in Windows 11 24H2 and later, as well as Windows Server 2025"
    - url: "https://learn.microsoft.com/en-us/troubleshoot/windows-server/system-management-components/upgrade-in-box-openssh-to-latest-openssh-release"
      title: "Upgrade in-box OpenSSH to the Latest OpenSSH Release - Windows Server | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "in-box) version that ships as part of the Windows and Windows Server installation media"
    - url: "https://msdl.microsoft.com/download/symbols/ssh.exe/624F5000137000/ssh.exe"
      title: "Microsoft Windows OpenSSH client · 11-23H2 x64 installation-media artifact"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSH_for_Windows_8.6p1"
    - url: "https://msdl.microsoft.com/download/symbols/ssh.exe/624F5000137000/ssh.exe"
      title: "Microsoft Windows OpenSSH client · 11-23H2 x64 installation-media artifact"
      published: null
      accessed: "2026-12-03"
      quote: "8.6.0.1"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Default TLS certificate authentication for this OS release was not established."
  sources: []
summary: "Check the OS build, Schannel group policy and separately serviced OpenSSH feature."
last_verified: "2026-12-03"
confidence: "unverified"
---

Check the OS build, Schannel group policy and separately serviced OpenSSH feature.
