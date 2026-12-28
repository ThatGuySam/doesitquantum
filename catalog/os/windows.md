---
id: windows
name: Windows
kind: os
ecosystem: os
vendor: Microsoft
parent: null
uses_public_key_crypto: indirect
key_exchange:
  requires:
    - setting
  status: pq-opt-in
  since_version: null
  algorithm: X25519MLKEM768
  note: "inherits from: schannel with PQ groups enabled on a serviced OS; the 25H2 x64 base client reports OpenSSH 9.5p2."
  sources:
    - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later
      title: TLS Supported Groups in Windows 11 versions 24H2, Windows Server 2025, and later - Win32 apps | Microsoft Learn
      published: null
      accessed: 2026-12-03
      quote: These groups are disabled by default
    - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
      title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon
      published: 2026-11-17
      accessed: 2026-12-03
      quote: Support in Windows 11 24H2 and later, as well as Windows Server 2025
    - url: https://learn.microsoft.com/en-us/troubleshoot/windows-server/system-management-components/upgrade-in-box-openssh-to-latest-openssh-release
      title: Upgrade in-box OpenSSH to the Latest OpenSSH Release - Windows Server | Microsoft Learn
      published: null
      accessed: 2026-12-03
      quote: in-box) version that ships as part of the Windows and Windows Server installation media
    - url: https://msdl.microsoft.com/download/symbols/ssh.exe/683625EE15b000/ssh.exe
      title: Microsoft Windows OpenSSH client · 11-25H2 x64 installation-media artifact
      published: null
      accessed: 2026-12-03
      quote: OpenSSH_for_Windows_9.5p2
    - url: https://msdl.microsoft.com/download/symbols/ssh.exe/683625EE15b000/ssh.exe
      title: Microsoft Windows OpenSSH client · 11-25H2 x64 installation-media artifact
      published: null
      accessed: 2026-12-03
      quote: 9.5.5.1
signatures:
  status: pq-opt-in
  requires: [setting]
  since_version: null
  algorithm: ML-DSA
  note: The October 2026 security update supports PQ TLS authentication with a suitable certificate.
  sources:
    - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
      title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon
      published: 2026-11-17
      accessed: 2026-12-03
      quote: With the October 2026 security update, Windows expands that foundation with pure post-quantum key exchange and authentication.
    - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
      title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon
      published: 2026-11-17
      accessed: 2026-12-03
      quote: X.509 certificates using ML-DSA
    - url: "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/766062c97d25b51ec8961b5ddae27ddef76bd827/WindowsServerDocs/identity/ad-cs/ml-dsa-overview.md"
      title: "Microsoft AD CS guidance on TLS authentication"
      published: null
      accessed: "2026-12-28"
      quote: "Configure Web Server, User, and Computer templates to issue ML-DSA certificates that authenticate servers and clients by using post-quantum signatures."
summary: Check the OS build, Schannel group policy and separately serviced OpenSSH feature.
last_verified: 2026-12-09
confidence: primary
statement_hosts:
  - learn.microsoft.com
  - techcommunity.microsoft.com
statements:
  - url: "https://learn.microsoft.com/en-us/windows/release-health/status-windows-11-26h2"
    title: "Windows 11, version 26H2 known issues and notifications"
    publisher: "Microsoft"
    published: "2026-11-18"
    accessed: "2026-12-08"
    kind: "status"
    quote: "Windows 11, version 26H2 is now available for all eligible devices."
  - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
    title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community Hub
    publisher: Microsoft
    published: 2026-11-17
    accessed: 2026-12-03
    kind: announcement
    quote: With the October 2026 security update, Windows expands that foundation with pure post-quantum key exchange and authentication.
headline_scope: tls
scope_sources:
  - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later
    title: TLS Supported Groups in Windows 11 versions 24H2, Windows Server 2025, and later - Win32 apps | Microsoft Learn
    published: null
    accessed: 2026-12-03
    quote: These groups are disabled by default
    id: key-exchange-1
  - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
    title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon
    published: 2026-11-17
    accessed: 2026-12-03
    quote: Support in Windows 11 24H2 and later, as well as Windows Server 2025
    id: key-exchange-2
  - url: https://learn.microsoft.com/en-us/troubleshoot/windows-server/system-management-components/upgrade-in-box-openssh-to-latest-openssh-release
    title: Upgrade in-box OpenSSH to the Latest OpenSSH Release - Windows Server | Microsoft Learn
    published: null
    accessed: 2026-12-03
    quote: in-box) version that ships as part of the Windows and Windows Server installation media
    id: key-exchange-3
  - url: https://msdl.microsoft.com/download/symbols/ssh.exe/683625EE15b000/ssh.exe
    title: Microsoft Windows OpenSSH client · 11-25H2 x64 installation-media artifact
    published: null
    accessed: 2026-12-03
    quote: OpenSSH_for_Windows_9.5p2
    id: key-exchange-4
  - url: https://msdl.microsoft.com/download/symbols/ssh.exe/683625EE15b000/ssh.exe
    title: Microsoft Windows OpenSSH client · 11-25H2 x64 installation-media artifact
    published: null
    accessed: 2026-12-03
    quote: 9.5.5.1
    id: key-exchange-5
  - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
    title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon
    published: 2026-11-17
    accessed: 2026-12-03
    quote: With the October 2026 security update, Windows expands that foundation with pure post-quantum key exchange and authentication.
    id: signatures-1
  - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
    title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon
    published: 2026-11-17
    accessed: 2026-12-03
    quote: X.509 certificates using ML-DSA
    id: signatures-2
  - id: ssh-default
    url: https://www.openssh.org/pq.html
    title: OpenSSH post-quantum cryptography
    quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
    published: null
    accessed: 2026-12-03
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
schema_version: 3
description: Windows is Microsoft's operating system for personal computers.
description_source: https://www.microsoft.com/en-us/windows/windows-11
latest_known_version: 11 26H2
latest_known_version_source: https://learn.microsoft.com/en-us/windows/release-health/status-windows-11-26h2
latest_known_version_checked: 2026-12-08
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases:
  - os/windows-10
  - os/windows-11-23h2
  - os/windows-11-24h2
  - os/windows-11-25h2
versions:
  - version: "10"
    released: null
    source: https://learn.microsoft.com/en-us/windows/release-health/release-information
    key_exchange:
      status: not-pq
      since_version: null
      algorithm: null
      note: "inherits from: schannel (the published baseline group list is classical); the 22H2 x64 base client reports OpenSSH 8.1p1."
      sources:
        - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-elliptic-curves-in-windows-10-1607-and-later
          title: TLS Elliptic Curves in Windows 10 version 1607 and later - Win32 apps | Microsoft Learn
          published: null
          accessed: 2026-12-03
          quote: curve25519 No NistP256 Yes NistP384 Yes
        - url: https://learn.microsoft.com/en-us/troubleshoot/windows-server/system-management-components/upgrade-in-box-openssh-to-latest-openssh-release
          title: Upgrade in-box OpenSSH to the Latest OpenSSH Release - Windows Server | Microsoft Learn
          published: null
          accessed: 2026-12-03
          quote: in-box) version that ships as part of the Windows and Windows Server installation media
        - url: https://msdl.microsoft.com/download/symbols/ssh.exe/5E71B1D2119000/ssh.exe
          title: Microsoft Windows OpenSSH client · 22H2 x64 installation-media artifact
          published: null
          accessed: 2026-12-03
          quote: OpenSSH_for_Windows_8.1p1
        - url: https://msdl.microsoft.com/download/symbols/ssh.exe/5E71B1D2119000/ssh.exe
          title: Microsoft Windows OpenSSH client · 22H2 x64 installation-media artifact
          published: null
          accessed: 2026-12-03
          quote: 8.1.0.1
    signatures:
      status: unknown
      since_version: null
      algorithm: null
      note: Default TLS certificate authentication for this OS release was not established.
      sources: []
    summary: Check the OS build, Schannel group policy and separately serviced OpenSSH feature.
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
    headline_scope: tls
    scope_sources:
      - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-elliptic-curves-in-windows-10-1607-and-later
        title: TLS Elliptic Curves in Windows 10 version 1607 and later - Win32 apps | Microsoft Learn
        published: null
        accessed: 2026-12-03
        quote: curve25519 No NistP256 Yes NistP384 Yes
        id: key-exchange-1
      - url: https://learn.microsoft.com/en-us/troubleshoot/windows-server/system-management-components/upgrade-in-box-openssh-to-latest-openssh-release
        title: Upgrade in-box OpenSSH to the Latest OpenSSH Release - Windows Server | Microsoft Learn
        published: null
        accessed: 2026-12-03
        quote: in-box) version that ships as part of the Windows and Windows Server installation media
        id: key-exchange-2
      - url: https://msdl.microsoft.com/download/symbols/ssh.exe/5E71B1D2119000/ssh.exe
        title: Microsoft Windows OpenSSH client · 22H2 x64 installation-media artifact
        published: null
        accessed: 2026-12-03
        quote: OpenSSH_for_Windows_8.1p1
        id: key-exchange-3
      - url: https://msdl.microsoft.com/download/symbols/ssh.exe/5E71B1D2119000/ssh.exe
        title: Microsoft Windows OpenSSH client · 22H2 x64 installation-media artifact
        published: null
        accessed: 2026-12-03
        quote: 8.1.0.1
        id: key-exchange-4
  - version: 11 23H2
    released: null
    source: https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information
    key_exchange:
      status: unknown
      since_version: null
      algorithm: null
      note: Microsoft confirms TLS 1.3 for this release. Its newer ML-KEM group reference does not establish this release’s supported groups. The installed OpenSSH version is separately serviced.
      sources:
        - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/protocols-in-tls-ssl--schannel-ssp-
          title: Microsoft Schannel TLS protocol support
          published: null
          accessed: 2026-12-03
          quote: TLS 1.3 is supported starting in Windows 11 and Windows Server 2022.
        - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later
          title: Microsoft Schannel supported groups
          published: null
          accessed: 2026-12-03
          quote: NEW post-quantum ML-KEM groups are now available in the latest Windows Insider Preview builds for Windows 11 client and Windows Server 2025.
        - url: https://learn.microsoft.com/en-us/troubleshoot/windows-server/system-management-components/upgrade-in-box-openssh-to-latest-openssh-release
          title: Upgrade in-box OpenSSH to the Latest OpenSSH Release - Windows Server | Microsoft Learn
          published: null
          accessed: 2026-12-03
          quote: in-box) version that ships as part of the Windows and Windows Server installation media
    signatures:
      status: unknown
      since_version: null
      algorithm: null
      note: Default TLS certificate authentication for this OS release was not established.
      sources: []
    summary: Check the OS build, Schannel group policy and separately serviced OpenSSH feature.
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
    headline_scope: tls
    scope_sources:
      - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/protocols-in-tls-ssl--schannel-ssp-
        title: Microsoft Schannel TLS protocol support
        published: null
        accessed: 2026-12-03
        quote: TLS 1.3 is supported starting in Windows 11 and Windows Server 2022.
        id: key-exchange-1
      - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later
        title: Microsoft Schannel supported groups
        published: null
        accessed: 2026-12-03
        quote: NEW post-quantum ML-KEM groups are now available in the latest Windows Insider Preview builds for Windows 11 client and Windows Server 2025.
        id: key-exchange-2
      - url: https://learn.microsoft.com/en-us/troubleshoot/windows-server/system-management-components/upgrade-in-box-openssh-to-latest-openssh-release
        title: Upgrade in-box OpenSSH to the Latest OpenSSH Release - Windows Server | Microsoft Learn
        published: null
        accessed: 2026-12-03
        quote: in-box) version that ships as part of the Windows and Windows Server installation media
        id: key-exchange-3
  - version: 11 24H2
    released: null
    source: https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information
    key_exchange:
      status: pq-opt-in
      since_version: null
      algorithm: X25519MLKEM768
      note: "inherits from: schannel with PQ groups enabled on a serviced OS; the 24H2 x64 base client reports OpenSSH 9.5p1."
      sources:
        - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later
          title: TLS Supported Groups in Windows 11 versions 24H2, Windows Server 2025, and later - Win32 apps | Microsoft Learn
          published: null
          accessed: 2026-12-03
          quote: These groups are disabled by default
        - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
          title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon
          published: 2026-11-17
          accessed: 2026-12-03
          quote: Support in Windows 11 24H2 and later, as well as Windows Server 2025
        - url: https://learn.microsoft.com/en-us/troubleshoot/windows-server/system-management-components/upgrade-in-box-openssh-to-latest-openssh-release
          title: Upgrade in-box OpenSSH to the Latest OpenSSH Release - Windows Server | Microsoft Learn
          published: null
          accessed: 2026-12-03
          quote: in-box) version that ships as part of the Windows and Windows Server installation media
        - url: https://msdl.microsoft.com/download/symbols/ssh.exe/65A0728B158000/ssh.exe
          title: Microsoft Windows OpenSSH client · 11-24H2 x64 installation-media artifact
          published: null
          accessed: 2026-12-03
          quote: OpenSSH_for_Windows_9.5p1
        - url: https://msdl.microsoft.com/download/symbols/ssh.exe/65A0728B158000/ssh.exe
          title: Microsoft Windows OpenSSH client · 11-24H2 x64 installation-media artifact
          published: null
          accessed: 2026-12-03
          quote: 9.5.0.1
    signatures:
      status: pq-opt-in
      since_version: null
      algorithm: ML-DSA
      note: The October 2026 security update supports PQ TLS authentication with a suitable certificate.
      sources:
        - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
          title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon
          published: 2026-11-17
          accessed: 2026-12-03
          quote: With the October 2026 security update, Windows expands that foundation with pure post-quantum key exchange and authentication.
        - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
          title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon
          published: 2026-11-17
          accessed: 2026-12-03
          quote: X.509 certificates using ML-DSA
    summary: Check the OS build, Schannel group policy and separately serviced OpenSSH feature.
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
    headline_scope: tls
    scope_sources:
      - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later
        title: TLS Supported Groups in Windows 11 versions 24H2, Windows Server 2025, and later - Win32 apps | Microsoft Learn
        published: null
        accessed: 2026-12-03
        quote: These groups are disabled by default
        id: key-exchange-1
      - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
        title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon
        published: 2026-11-17
        accessed: 2026-12-03
        quote: Support in Windows 11 24H2 and later, as well as Windows Server 2025
        id: key-exchange-2
      - url: https://learn.microsoft.com/en-us/troubleshoot/windows-server/system-management-components/upgrade-in-box-openssh-to-latest-openssh-release
        title: Upgrade in-box OpenSSH to the Latest OpenSSH Release - Windows Server | Microsoft Learn
        published: null
        accessed: 2026-12-03
        quote: in-box) version that ships as part of the Windows and Windows Server installation media
        id: key-exchange-3
      - url: https://msdl.microsoft.com/download/symbols/ssh.exe/65A0728B158000/ssh.exe
        title: Microsoft Windows OpenSSH client · 11-24H2 x64 installation-media artifact
        published: null
        accessed: 2026-12-03
        quote: OpenSSH_for_Windows_9.5p1
        id: key-exchange-4
      - url: https://msdl.microsoft.com/download/symbols/ssh.exe/65A0728B158000/ssh.exe
        title: Microsoft Windows OpenSSH client · 11-24H2 x64 installation-media artifact
        published: null
        accessed: 2026-12-03
        quote: 9.5.0.1
        id: key-exchange-5
      - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
        title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon
        published: 2026-11-17
        accessed: 2026-12-03
        quote: With the October 2026 security update, Windows expands that foundation with pure post-quantum key exchange and authentication.
        id: signatures-1
      - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
        title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon
        published: 2026-11-17
        accessed: 2026-12-03
        quote: X.509 certificates using ML-DSA
        id: signatures-2
      - id: ssh-default
        url: https://www.openssh.org/pq.html
        title: OpenSSH post-quantum cryptography
        quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
        published: null
        accessed: 2026-12-03
    statements:
      - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
        title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community Hub
        publisher: Microsoft
        published: 2026-11-17
        accessed: 2026-12-03
        kind: announcement
        quote: With the October 2026 security update, Windows expands that foundation with pure post-quantum key exchange and authentication.
    statement_hosts:
      - techcommunity.microsoft.com
  - version: 11 25H2
    released: null
    source: https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information
    key_exchange:
      status: pq-opt-in
      since_version: null
      algorithm: X25519MLKEM768
      note: "inherits from: schannel with PQ groups enabled on a serviced OS; the 25H2 x64 base client reports OpenSSH 9.5p2."
      sources:
        - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later
          title: TLS Supported Groups in Windows 11 versions 24H2, Windows Server 2025, and later - Win32 apps | Microsoft Learn
          published: null
          accessed: 2026-12-03
          quote: These groups are disabled by default
        - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
          title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon
          published: 2026-11-17
          accessed: 2026-12-03
          quote: Support in Windows 11 24H2 and later, as well as Windows Server 2025
        - url: https://learn.microsoft.com/en-us/troubleshoot/windows-server/system-management-components/upgrade-in-box-openssh-to-latest-openssh-release
          title: Upgrade in-box OpenSSH to the Latest OpenSSH Release - Windows Server | Microsoft Learn
          published: null
          accessed: 2026-12-03
          quote: in-box) version that ships as part of the Windows and Windows Server installation media
        - url: https://msdl.microsoft.com/download/symbols/ssh.exe/683625EE15b000/ssh.exe
          title: Microsoft Windows OpenSSH client · 11-25H2 x64 installation-media artifact
          published: null
          accessed: 2026-12-03
          quote: OpenSSH_for_Windows_9.5p2
        - url: https://msdl.microsoft.com/download/symbols/ssh.exe/683625EE15b000/ssh.exe
          title: Microsoft Windows OpenSSH client · 11-25H2 x64 installation-media artifact
          published: null
          accessed: 2026-12-03
          quote: 9.5.5.1
    signatures:
      status: pq-opt-in
      since_version: null
      algorithm: ML-DSA
      note: The October 2026 security update supports PQ TLS authentication with a suitable certificate.
      sources:
        - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
          title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon
          published: 2026-11-17
          accessed: 2026-12-03
          quote: With the October 2026 security update, Windows expands that foundation with pure post-quantum key exchange and authentication.
        - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
          title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon
          published: 2026-11-17
          accessed: 2026-12-03
          quote: X.509 certificates using ML-DSA
    summary: Check the OS build, Schannel group policy and separately serviced OpenSSH feature.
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
    headline_scope: tls
    scope_sources:
      - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later
        title: TLS Supported Groups in Windows 11 versions 24H2, Windows Server 2025, and later - Win32 apps | Microsoft Learn
        published: null
        accessed: 2026-12-03
        quote: These groups are disabled by default
        id: key-exchange-1
      - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
        title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon
        published: 2026-11-17
        accessed: 2026-12-03
        quote: Support in Windows 11 24H2 and later, as well as Windows Server 2025
        id: key-exchange-2
      - url: https://learn.microsoft.com/en-us/troubleshoot/windows-server/system-management-components/upgrade-in-box-openssh-to-latest-openssh-release
        title: Upgrade in-box OpenSSH to the Latest OpenSSH Release - Windows Server | Microsoft Learn
        published: null
        accessed: 2026-12-03
        quote: in-box) version that ships as part of the Windows and Windows Server installation media
        id: key-exchange-3
      - url: https://msdl.microsoft.com/download/symbols/ssh.exe/683625EE15b000/ssh.exe
        title: Microsoft Windows OpenSSH client · 11-25H2 x64 installation-media artifact
        published: null
        accessed: 2026-12-03
        quote: OpenSSH_for_Windows_9.5p2
        id: key-exchange-4
      - url: https://msdl.microsoft.com/download/symbols/ssh.exe/683625EE15b000/ssh.exe
        title: Microsoft Windows OpenSSH client · 11-25H2 x64 installation-media artifact
        published: null
        accessed: 2026-12-03
        quote: 9.5.5.1
        id: key-exchange-5
      - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
        title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon
        published: 2026-11-17
        accessed: 2026-12-03
        quote: With the October 2026 security update, Windows expands that foundation with pure post-quantum key exchange and authentication.
        id: signatures-1
      - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
        title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon
        published: 2026-11-17
        accessed: 2026-12-03
        quote: X.509 certificates using ML-DSA
        id: signatures-2
      - id: ssh-default
        url: https://www.openssh.org/pq.html
        title: OpenSSH post-quantum cryptography
        quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
        published: null
        accessed: 2026-12-03
    statements:
      - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
        title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community Hub
        publisher: Microsoft
        published: 2026-11-17
        accessed: 2026-12-03
        kind: announcement
        quote: With the October 2026 security update, Windows expands that foundation with pure post-quantum key exchange and authentication.
    statement_hosts:
      - techcommunity.microsoft.com
---

Check the OS build, Schannel group policy and separately serviced OpenSSH feature.

## Official statements

- [Windows 11, version 26H2 known issues and notifications](<https://learn.microsoft.com/en-us/windows/release-health/status-windows-11-26h2>) · 2026-11-18
- [Preparing for a Post-Quantum Future with TLS in Windows &#124; Microsoft Community Hub](<https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619>) · 2026-11-17
