---
schema_version: 2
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
headline_scope: tls
scope_sources:
  - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-elliptic-curves-in-windows-10-1607-and-later
    title: TLS Elliptic Curves in Windows 10 version 1607 and later - Win32 apps | Microsoft Learn
    published: null
    accessed: '2026-12-03'
    quote: curve25519 No NistP256 Yes NistP384 Yes
    id: key-exchange-1
  - url: https://learn.microsoft.com/en-us/troubleshoot/windows-server/system-management-components/upgrade-in-box-openssh-to-latest-openssh-release
    title: Upgrade in-box OpenSSH to the Latest OpenSSH Release - Windows Server | Microsoft Learn
    published: null
    accessed: '2026-12-03'
    quote: in-box) version that ships as part of the Windows and Windows Server installation media
    id: key-exchange-2
  - url: https://msdl.microsoft.com/download/symbols/ssh.exe/5E71B1D2119000/ssh.exe
    title: Microsoft Windows OpenSSH client · 22H2 x64 installation-media artifact
    published: null
    accessed: '2026-12-03'
    quote: OpenSSH_for_Windows_8.1p1
    id: key-exchange-3
  - url: https://msdl.microsoft.com/download/symbols/ssh.exe/5E71B1D2119000/ssh.exe
    title: Microsoft Windows OpenSSH client · 22H2 x64 installation-media artifact
    published: null
    accessed: '2026-12-03'
    quote: 8.1.0.1
    id: key-exchange-4
scopes:
  - id: tls
    label: Windows Schannel TLS
    operation: tls
    plane: data
    applies_when: Applications using the Windows Schannel provider on the named release with its documented servicing level and group policy.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
    claims:
      - role: client
        capability: key_exchange
        status: not-pq
        note: The published Schannel group list for this release contains classical groups only.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: server
        capability: key_exchange
        status: not-pq
        note: The published Schannel group list for this release contains classical groups only.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: schannel
        target: tool/schannel
        version_constraint: This Windows release and installed security update
        applies_when: Applications using the Windows Schannel provider on the named release with its documented servicing level and group policy.
        feature: Windows system TLS provider
        source_refs:
          - key-exchange-1
          - key-exchange-2
        selection: selected
        evaluation:
          status: unresolved
          note: Applications using other TLS providers have separate behavior. The Schannel configuration follows the installed build and group policy.
---

Check the OS build, Schannel group policy and separately serviced OpenSSH feature.
