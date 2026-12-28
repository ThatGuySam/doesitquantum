---
schema_version: 3
description: Schannel is the Windows security provider that implements TLS.
description_source: https://learn.microsoft.com/en-us/windows/win32/secauthn/secure-channel
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "schannel"
name: "Schannel"
kind: "software"
ecosystem: "tool"
vendor: "Microsoft"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  requires:
    - setting
  status: pq-opt-in
  since_version: null
  algorithm: X25519MLKEM768, SecP256r1MLKEM768, SecP384r1MLKEM1024, ML-KEM-512, ML-KEM-768, ML-KEM-1024
  note: Microsoft lists KB5099536 for hybrid ML-KEM on Windows Server 2025. Administrators must enable the hybrid or pure ML-KEM groups for TLS 1.3. Windows 11 uses Curve25519, NIST P-256 and NIST P-384 by default.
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
    - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later
      title: Microsoft Windows Schannel supported group defaults
      published: null
      accessed: 2026-12-10
      quote: nistP256
    - url: "https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/windows-tls-1-3-and-post-quantum-crypto-faq/4556389"
      title: "Microsoft TLS FAQ for Windows Server 2025"
      published: null
      accessed: "2026-12-13"
      quote: "For Windows Server 2025 use the patch from July 14, 2026-KB5099536 (OS Build 26100.33158)"
    - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
      title: "Microsoft on choosing pure ML-KEM for TLS"
      published: 2026-11-17
      accessed: "2026-12-21"
      quote: "organizations can also use pure ML-KEM key exchange."
    - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later
      title: "Microsoft Schannel supported groups"
      published: null
      accessed: "2026-12-21"
      quote: "mlkem768 TLS 1.3"
    - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later
      title: "Schannel TLS 1.3 supported groups"
      published: null
      accessed: "2026-12-21"
      quote: "x25519_mlkem768 TLS 1.3"
    - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later
      title: "Schannel TLS 1.3 supported groups"
      published: null
      accessed: "2026-12-21"
      quote: "secp256r1_mlkem768 TLS 1.3"
    - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later
      title: "Schannel TLS 1.3 supported groups"
      published: null
      accessed: "2026-12-21"
      quote: "secp384r1_mlkem1024 TLS 1.3"
    - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later
      title: "Schannel TLS 1.3 supported groups"
      published: null
      accessed: "2026-12-21"
      quote: "mlkem512 TLS 1.3"
    - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later
      title: "Schannel TLS 1.3 supported groups"
      published: null
      accessed: "2026-12-21"
      quote: "mlkem1024 TLS 1.3"
signatures:
  status: pq-opt-in
  requires: [setting]
  since_version: null
  algorithm: ML-DSA
  note: Windows 11 defaults include TLS 1.2 suites with ECDSA and RSA authentication. The October 2026 security update adds PQ TLS authentication with a suitable ML-DSA certificate and compatible peers.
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
    - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-cipher-suites-in-windows-11
      title: Microsoft Schannel ECDSA default cipher suite
      published: null
      accessed: 2026-12-13
      quote: TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384
    - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-cipher-suites-in-windows-11
      title: Microsoft Schannel RSA default cipher suite
      published: null
      accessed: 2026-12-13
      quote: TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384
    - url: "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/766062c97d25b51ec8961b5ddae27ddef76bd827/WindowsServerDocs/identity/ad-cs/ml-dsa-overview.md"
      title: "Microsoft AD CS guidance on TLS authentication"
      published: null
      accessed: "2026-12-28"
      quote: "Configure Web Server, User, and Computer templates to issue ML-DSA certificates that authenticate servers and clients by using post-quantum signatures."
summary: "Check Windows servicing level and the supported-groups policy."
last_verified: "2026-12-21"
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
  - url: "https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/windows-tls-1-3-and-post-quantum-crypto-faq/4556389"
    title: "Windows, TLS 1.3 and Post Quantum Crypto FAQ"
    publisher: "Microsoft"
    published: "2026-09-14"
    accessed: "2026-12-05"
    kind: "documentation"
    quote: "TLS Hybrid Key Exchange using ML-KEM groups is available on Windows 11 starting with update KB5089573 for 24H2 and 25H2 and KB5095091 for 26H1."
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
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/766062c97d25b51ec8961b5ddae27ddef76bd827/WindowsServerDocs/identity/ad-cs/ml-dsa-overview.md"
    title: "Microsoft AD CS guidance on TLS authentication"
    published: null
    accessed: "2026-12-28"
    quote: "Configure Web Server, User, and Computer templates to issue ML-DSA certificates that authenticate servers and clients by using post-quantum signatures."
scopes:
  - id: tls
    label: Windows Schannel TLS 1.3
    operation: tls
    plane: data
    applies_when: A documented Windows servicing build with the required Schannel supported groups enabled and a compatible TLS 1.3 peer.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - signatures-2
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: Enable a supported Schannel group on updated 24H2, 25H2 or Server 2025; Microsoft separately lists Insider build floors.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: client
        capability: signatures
        status: pq-opt-in
        note: The October 2026 security update supports PQ TLS authentication with a suitable certificate.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-setup
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: Enable a supported Schannel group on updated 24H2, 25H2 or Server 2025; Microsoft separately lists Insider build floors.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: server
        capability: signatures
        status: pq-opt-in
        note: The October 2026 security update supports PQ TLS authentication with a suitable certificate.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-setup
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: standard/aes-gcm
    constraint: Schannel AES-GCM record protection when one of the documented GCM suites is negotiated
    basis: declared
    usage: possible
    phase: runtime
    source: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-cipher-suites-in-windows-11
---

Check Windows servicing level and the supported-groups policy.

## Official statements

- [Preparing for a Post-Quantum Future with TLS in Windows &#124; Microsoft Community Hub](<https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619>) · 2026-11-17
- [Windows, TLS 1.3 and Post Quantum Crypto FAQ](<https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/windows-tls-1-3-and-post-quantum-crypto-faq/4556389>) · 2026-09-14
