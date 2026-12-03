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
  note: "Microsoft confirms TLS 1.3 for this release. Its newer ML-KEM group reference does not establish this release’s supported groups. The installed OpenSSH version is separately serviced."
  sources:
    - url: "https://learn.microsoft.com/en-us/windows/win32/secauthn/protocols-in-tls-ssl--schannel-ssp-"
      title: "Microsoft Schannel TLS protocol support"
      published: null
      accessed: "2026-12-03"
      quote: "TLS 1.3 is supported starting in Windows 11 and Windows Server 2022."
    - url: "https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later"
      title: "Microsoft Schannel supported groups"
      published: null
      accessed: "2026-12-03"
      quote: "NEW post-quantum ML-KEM groups are now available in the latest Windows Insider Preview builds for Windows 11 client and Windows Server 2025."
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
confidence: "primary"
---

Check the OS build, Schannel group policy and separately serviced OpenSSH feature.
