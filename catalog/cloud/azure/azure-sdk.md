---
schema_version: 3
description: Azure SDK libraries let applications call and manage Azure services.
description_source: https://learn.microsoft.com/en-us/azure/developer/intro/azure-developer-overview
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "azure-sdk"
name: "Windows Schannel-based SDK clients"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: "azure"
uses_public_key_crypto: "indirect"
key_exchange:
  requires:
    - setting
  status: "pq-opt-in"
  since_version: "Windows 11 / Server 2025 (GA announced 2026-07-14)"
  algorithm: "Hybrid ML-KEM"
  note: ""
  sources:
    - url: "https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/asp-net-kestrel-and-schannel-ga-with-tls-1-3-post-quantum-cryptography/4536649"
      title: "ASP.NET, Kestrel and Schannel GA with TLS 1.3 Post-Quantum Cryptography"
      published: "2026-07-14"
      accessed: "2026-12-03"
      quote: "the PQC groups are not enabled by default, so you must set them up."
signatures:
  status: "pq-opt-in"
  requires: [setting]
  since_version: "October 2026 Windows security update"
  algorithm: "ML-DSA"
  note: "Microsoft documents ML-DSA certificate authentication in Windows 11 24H2 and later and Windows Server 2025 with the October 2026 security update. The client or server must use Schannel and have the appropriate certificate and peer support."
  sources:
    - url: "https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619"
      title: "Preparing for a Post-Quantum Future with TLS in Windows"
      published: "2026-11-17"
      accessed: "2026-12-03"
      quote: "With the October 2026 security update, Windows expands that foundation with pure post-quantum key exchange and authentication."
    - url: "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/766062c97d25b51ec8961b5ddae27ddef76bd827/WindowsServerDocs/identity/ad-cs/ml-dsa-overview.md"
      title: "Microsoft AD CS TLS certificate configuration"
      published: null
      accessed: "2026-12-28"
      quote: "Configure Web Server, User, and Computer templates to issue ML-DSA certificates that authenticate servers and clients by using post-quantum signatures."
    - url: "https://raw.githubusercontent.com/MicrosoftDocs/win32/bc82a65f74ef2c4f2f44a3d7db5f7cfebfdc3583/desktop-src/SecAuthN/schannel-credentials.md"
      title: "Schannel credential requirements"
      published: null
      accessed: "2026-12-28"
      quote: "Schannel protocols require credentials to authenticate servers and optionally, clients."
summary: "On updated Windows enable a supported hybrid group in Schannel and confirm the SDK uses that TLS provider."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/asp-net-kestrel-and-schannel-ga-with-tls-1-3-post-quantum-cryptography/4536649"
docs_title: "ASP.NET, Kestrel and Schannel GA with TLS 1.3 Post-Quantum Cryptography"
how_to_check: "On updated Windows enable a supported hybrid group in Schannel and confirm the SDK uses that TLS provider."
effective: "Windows 11 / Server 2025 (GA announced 2026-07-14)"
statements:
  - url: "https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619"
    title: "Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community Hub"
    publisher: "Microsoft Azure"
    published: "2026-11-17"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "With the October 2026 security update, Windows expands that foundation with pure post-quantum key exchange and authentication."
  - url: "https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/asp-net-kestrel-and-schannel-ga-with-tls-1-3-post-quantum-cryptography/4536649"
    title: "ASP.NET, Kestrel and Schannel GA with TLS 1.3 Post-Quantum Cryptography | Microsoft Community Hub"
    publisher: "Microsoft Azure"
    published: "2026-07-14"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "Hybrid TLS using ML-KEM key exchange groups is now generally available (GA) in Windows 11 and Windows Server 2025."
headline_scope: tls
scope_sources:
  - url: https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/asp-net-kestrel-and-schannel-ga-with-tls-1-3-post-quantum-cryptography/4536649
    title: ASP.NET, Kestrel and Schannel GA with TLS 1.3 Post-Quantum Cryptography
    published: '2026-07-14'
    accessed: '2026-12-03'
    quote: the PQC groups are not enabled by default, so you must set them up.
    id: key-exchange-1
  - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
    title: Preparing for a Post-Quantum Future with TLS in Windows
    published: '2026-11-17'
    accessed: '2026-12-03'
    quote: With the October 2026 security update, Windows expands that foundation with pure post-quantum key exchange and authentication.
    id: signatures-1
scopes:
  - id: tls
    label: SDK HTTPS via Windows Schannel
    operation: tls
    plane: data
    applies_when: On updated Windows enable a supported hybrid group in Schannel and confirm the SDK uses that TLS provider.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: On updated Windows enable a supported hybrid group in Schannel and confirm the SDK uses that TLS provider.
        basis: primary
        since_version: Windows 11 / Server 2025 (GA announced 2026-07-14)
        algorithm: Hybrid ML-KEM
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: schannel
        target: tool/schannel
        version_constraint: Serviced Windows with hybrid Schannel groups
        applies_when: On updated Windows enable a supported hybrid group in Schannel and confirm the SDK uses that TLS provider.
        feature: Hybrid TLS groups in the Windows provider
        source_refs:
          - key-exchange-1
        selection: selected
        evaluation:
          status: unresolved
          note: This is the Windows Schannel path. Confirm that the SDK selects Schannel and that the required group is enabled.
---

On updated Windows enable a supported hybrid group in Schannel and confirm the SDK uses that TLS provider.

## Official statements

- [Preparing for a Post-Quantum Future with TLS in Windows &#124; Microsoft Community Hub](<https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619>) · 2026-11-17
- [ASP.NET, Kestrel and Schannel GA with TLS 1.3 Post-Quantum Cryptography &#124; Microsoft Community Hub](<https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/asp-net-kestrel-and-schannel-ga-with-tls-1-3-post-quantum-cryptography/4536649>) · 2026-07-14
