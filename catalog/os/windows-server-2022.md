---
schema_version: 1
id: "windows-server-2022"
name: "Windows Server 2022"
kind: "os"
ecosystem: "os"
vendor: "Microsoft"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "inherits from: schannel; Microsoft documents newer release support but the older SKU’s complete shipped group list was not established; KB5136487 ships OpenSSH client and server file version 9.5.5.3."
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
    - url: "https://go.microsoft.com/fwlink/?LinkId=2388689"
      title: "Microsoft KB5136487 file information (CSV)"
      published: null
      accessed: "2026-12-03"
      quote: "\"ssh.exe\",\"9.5.5.3\""
    - url: "https://go.microsoft.com/fwlink/?LinkId=2388689"
      title: "Microsoft KB5136487 file information (CSV)"
      published: null
      accessed: "2026-12-03"
      quote: "\"sshd.exe\",\"9.5.5.3\""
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
