---
schema_version: 1
id: "windows-10"
name: "Windows 10"
kind: "os"
ecosystem: "os"
vendor: "Microsoft"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "inherits from: schannel (the published baseline group list is classical); the 22H2 x64 base client reports OpenSSH 8.1p1."
  sources:
    - url: "https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-elliptic-curves-in-windows-10-1607-and-later"
      title: "TLS Elliptic Curves in Windows 10 version 1607 and later - Win32 apps | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "curve25519 No NistP256 Yes NistP384 Yes"
    - url: "https://learn.microsoft.com/en-us/troubleshoot/windows-server/system-management-components/upgrade-in-box-openssh-to-latest-openssh-release"
      title: "Upgrade in-box OpenSSH to the Latest OpenSSH Release - Windows Server | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "in-box) version that ships as part of the Windows and Windows Server installation media"
    - url: "https://msdl.microsoft.com/download/symbols/ssh.exe/5E71B1D2119000/ssh.exe"
      title: "Microsoft Windows OpenSSH client · 22H2 x64 installation-media artifact"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSH_for_Windows_8.1p1"
    - url: "https://msdl.microsoft.com/download/symbols/ssh.exe/5E71B1D2119000/ssh.exe"
      title: "Microsoft Windows OpenSSH client · 22H2 x64 installation-media artifact"
      published: null
      accessed: "2026-12-03"
      quote: "8.1.0.1"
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
