---
schema_version: 2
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
  - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/protocols-in-tls-ssl--schannel-ssp-
    title: Microsoft Schannel TLS protocol support
    published: null
    accessed: '2026-12-03'
    quote: TLS 1.3 is supported starting in Windows 11 and Windows Server 2022.
    id: key-exchange-1
  - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later
    title: Microsoft Schannel supported groups
    published: null
    accessed: '2026-12-03'
    quote: NEW post-quantum ML-KEM groups are now available in the latest Windows Insider Preview builds for Windows 11 client and Windows Server 2025.
    id: key-exchange-2
  - url: https://learn.microsoft.com/en-us/troubleshoot/windows-server/system-management-components/upgrade-in-box-openssh-to-latest-openssh-release
    title: Upgrade in-box OpenSSH to the Latest OpenSSH Release - Windows Server | Microsoft Learn
    published: null
    accessed: '2026-12-03'
    quote: in-box) version that ships as part of the Windows and Windows Server installation media
    id: key-exchange-3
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
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: TLS 1.3 is available. The cited group rollout does not establish hybrid support for this release.
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: server
        capability: key_exchange
        status: unknown
        note: TLS 1.3 is available. The cited group rollout does not establish hybrid support for this release.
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
