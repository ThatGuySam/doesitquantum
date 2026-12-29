---
schema_version: 3
description: IIS is Microsoft's web server for Windows.
description_source: https://www.iis.net/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "iis"
name: "IIS"
kind: "server"
ecosystem: "server"
vendor: "Microsoft"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  requires:
    - setting
  status: "pq-opt-in"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "inherits from: schannel on supported Windows releases with hybrid groups enabled."
  sources:
    - url: "https://learn.microsoft.com/en-us/iis/manage/configuring-security/how-to-set-up-ssl-on-iis"
      title: "How to Set Up SSL on IIS 7 or later | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "HTTP.sys looks in its SSL configuration"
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
signatures:
  status: "pq-opt-in"
  requires: [setting]
  since_version: null
  algorithm: "ML-DSA"
  note: "inherits from: schannel with a suitable HTTPS binding and certificate."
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
    - url: "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/766062c97d25b51ec8961b5ddae27ddef76bd827/WindowsServerDocs/identity/ad-cs/configure-ml-dsa-certificate-templates.md"
      title: "Microsoft AD CS server TLS credential setup"
      published: null
      accessed: "2026-12-28"
      quote: "Configure an ML-DSA TLS certificate template by duplicating the built-in **Web Server** template."
    - url: "https://raw.githubusercontent.com/MicrosoftDocs/win32/bc82a65f74ef2c4f2f44a3d7db5f7cfebfdc3583/desktop-src/SecAuthN/schannel-credentials.md"
      title: "Schannel credential requirements"
      published: null
      accessed: "2026-12-28"
      quote: "Schannel protocols require credentials to authenticate servers and optionally, clients."
    - url: "https://raw.githubusercontent.com/MicrosoftDocs/win32/bc82a65f74ef2c4f2f44a3d7db5f7cfebfdc3583/desktop-src/Http/add-sslcert.md"
      title: "Microsoft HTTP Server API certificate binding"
      published: "2018-05-31"
      accessed: "2026-12-28"
      quote: "Adds a new Secure Sockets Layer (SSL) server certificate binding and the corresponding client certificate policies for an IP address and port."
summary: "Check the Windows build, Schannel policy and HTTP.sys certificate binding."
last_verified: "2026-12-09"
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
  - url: https://learn.microsoft.com/en-us/iis/manage/configuring-security/how-to-set-up-ssl-on-iis
    title: How to Set Up SSL on IIS 7 or later | Microsoft Learn
    published: null
    accessed: '2026-12-03'
    quote: HTTP.sys looks in its SSL configuration
    id: key-exchange-1
  - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later
    title: TLS Supported Groups in Windows 11 versions 24H2, Windows Server 2025, and later - Win32 apps | Microsoft Learn
    published: null
    accessed: '2026-12-03'
    quote: These groups are disabled by default
    id: key-exchange-2
  - url: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
    title: Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community HubLikeCommentCalifornia Consumer Privacy Act (CCPA) Opt-Out Icon
    published: '2026-11-17'
    accessed: '2026-12-03'
    quote: Support in Windows 11 24H2 and later, as well as Windows Server 2025
    id: key-exchange-3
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
    url: "https://raw.githubusercontent.com/MicrosoftDocs/windowsserverdocs/766062c97d25b51ec8961b5ddae27ddef76bd827/WindowsServerDocs/identity/ad-cs/configure-ml-dsa-certificate-templates.md"
    title: "Microsoft AD CS server TLS credential setup"
    published: null
    accessed: "2026-12-28"
    quote: "Configure an ML-DSA TLS certificate template by duplicating the built-in **Web Server** template."
  - id: "signatures-setup-2"
    url: "https://raw.githubusercontent.com/MicrosoftDocs/win32/bc82a65f74ef2c4f2f44a3d7db5f7cfebfdc3583/desktop-src/SecAuthN/schannel-credentials.md"
    title: "Schannel credential requirements"
    published: null
    accessed: "2026-12-28"
    quote: "Schannel protocols require credentials to authenticate servers and optionally, clients."
  - id: "signatures-setup-3"
    url: "https://raw.githubusercontent.com/MicrosoftDocs/win32/bc82a65f74ef2c4f2f44a3d7db5f7cfebfdc3583/desktop-src/Http/add-sslcert.md"
    title: "Microsoft HTTP Server API certificate binding"
    published: "2018-05-31"
    accessed: "2026-12-28"
    quote: "Adds a new Secure Sockets Layer (SSL) server certificate binding and the corresponding client certificate policies for an IP address and port."
scopes:
  - id: tls
    label: IIS HTTPS through HTTP.sys and Schannel
    operation: tls
    plane: data
    applies_when: IIS with a supported, serviced Windows Schannel build and the hybrid TLS group enabled.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - signatures-1
      - signatures-2
    claims:
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: 'inherits from: schannel on supported Windows releases with hybrid groups enabled.'
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
      - role: server
        capability: signatures
        status: pq-opt-in
        note: 'inherits from: schannel with a suitable HTTPS binding and certificate.'
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-setup
          - signatures-setup-2
          - signatures-setup-3
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: server
        capability: key_exchange
        group: schannel
        target: tool/schannel
        version_constraint: Serviced Windows 11 24H2 or Windows Server 2025 or later
        applies_when: IIS with a supported, serviced Windows Schannel build and the hybrid TLS group enabled.
        feature: TLS group implementation
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
        selection: selected
        evaluation:
          status: unresolved
          note: The HTTPS binding uses Windows TLS. Verify the supported groups enabled on that Windows build.
---

Check the Windows build, Schannel policy and HTTP.sys certificate binding.

## Official statements

- [Preparing for a Post-Quantum Future with TLS in Windows &#124; Microsoft Community Hub](<https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619>) · 2026-11-17
