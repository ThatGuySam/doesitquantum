---
schema_version: 2
id: "windows-11-25h2"
name: "Windows 11 25H2"
kind: "os"
ecosystem: "os"
vendor: "Microsoft"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-opt-in"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "inherits from: schannel with PQ groups enabled on a serviced OS; the 25H2 x64 base client reports OpenSSH 9.5p2."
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
    - url: "https://learn.microsoft.com/en-us/troubleshoot/windows-server/system-management-components/upgrade-in-box-openssh-to-latest-openssh-release"
      title: "Upgrade in-box OpenSSH to the Latest OpenSSH Release - Windows Server | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "in-box) version that ships as part of the Windows and Windows Server installation media"
    - url: "https://msdl.microsoft.com/download/symbols/ssh.exe/683625EE15b000/ssh.exe"
      title: "Microsoft Windows OpenSSH client · 11-25H2 x64 installation-media artifact"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSH_for_Windows_9.5p2"
    - url: "https://msdl.microsoft.com/download/symbols/ssh.exe/683625EE15b000/ssh.exe"
      title: "Microsoft Windows OpenSSH client · 11-25H2 x64 installation-media artifact"
      published: null
      accessed: "2026-12-03"
      quote: "9.5.5.1"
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
summary: "Check the OS build, Schannel group policy and separately serviced OpenSSH feature."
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
headline_scope: tls
scope_sources:
  - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later
    title: TLS Supported Groups in Windows 11 versions 24H2, Windows Server 2025, and later - Win32 apps | Microsoft Learn
    published: null
    accessed: '2026-12-03'
    quote: These groups are disabled by default
    id: key-exchange-1
  - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
    title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon
    published: '2026-11-17'
    accessed: '2026-12-03'
    quote: Support in Windows 11 24H2 and later, as well as Windows Server 2025
    id: key-exchange-2
  - url: https://learn.microsoft.com/en-us/troubleshoot/windows-server/system-management-components/upgrade-in-box-openssh-to-latest-openssh-release
    title: Upgrade in-box OpenSSH to the Latest OpenSSH Release - Windows Server | Microsoft Learn
    published: null
    accessed: '2026-12-03'
    quote: in-box) version that ships as part of the Windows and Windows Server installation media
    id: key-exchange-3
  - url: https://msdl.microsoft.com/download/symbols/ssh.exe/683625EE15b000/ssh.exe
    title: Microsoft Windows OpenSSH client · 11-25H2 x64 installation-media artifact
    published: null
    accessed: '2026-12-03'
    quote: OpenSSH_for_Windows_9.5p2
    id: key-exchange-4
  - url: https://msdl.microsoft.com/download/symbols/ssh.exe/683625EE15b000/ssh.exe
    title: Microsoft Windows OpenSSH client · 11-25H2 x64 installation-media artifact
    published: null
    accessed: '2026-12-03'
    quote: 9.5.5.1
    id: key-exchange-5
  - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
    title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon
    published: '2026-11-17'
    accessed: '2026-12-03'
    quote: With the October 2026 security update, Windows expands that foundation with pure post-quantum key exchange and authentication.
    id: signatures-1
  - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
    title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon
    published: '2026-11-17'
    accessed: '2026-12-03'
    quote: X.509 certificates using ML-DSA
    id: signatures-2
  - id: ssh-default
    url: https://www.openssh.org/pq.html
    title: OpenSSH post-quantum cryptography
    quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
    published: null
    accessed: '2026-12-03'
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
      - key-exchange-5
      - signatures-1
      - signatures-2
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: Enable hybrid groups in Schannel policy on the serviced build and use a compatible peer.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: Enable hybrid groups in Schannel policy on the serviced build and use a compatible peer.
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
  - id: openssh-client
    label: In-box OpenSSH client transport
    operation: ssh
    plane: data
    applies_when: Check the OS build, Schannel group policy and separately serviced OpenSSH feature.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
      - key-exchange-5
      - signatures-1
      - signatures-2
      - ssh-default
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        note: The package version qualifies upstream, but verify the Windows feature’s effective KexAlgorithms before assigning its default.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-4
          - ssh-default
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: openssh-client
        target: tool/openssh-client
        version_constraint: In-box OpenSSH on the documented build
        applies_when: Check the OS build, Schannel group policy and separately serviced OpenSSH feature.
        feature: Separately serviced Windows SSH feature
        source_refs:
          - key-exchange-4
          - ssh-default
        selection: selected
        evaluation:
          status: unresolved
          note: Check the optional feature version and effective configuration separately from Schannel.
---

Check the OS build, Schannel group policy and separately serviced OpenSSH feature.

## Official statements

- [Preparing for a Post-Quantum Future with TLS in Windows &#124; Microsoft Community Hub](<https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619>) · 2026-11-17
