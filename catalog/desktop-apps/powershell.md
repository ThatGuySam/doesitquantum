---
schema_version: 3
description: "PowerShell combines a command shell and a scripting language for automating tasks."
description_source: https://raw.githubusercontent.com/PowerShell/PowerShell/6460b241f9291c850a0df92000b3544191739748/README.md
latest_known_version: 2026.1204.1957.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9NKRKS354G33%2C9PNTSCMCG01J%2C9P5TNM4TNGFV%2C9WZDNCRFJ4Q7%2C9P6R413Q490K%2C9MSMLRH6LZF3%2C9NH145MPG9KP%2C9MX1JCND7WKM%2C9MZ1SNWT0N5D%2C9NC3260BPBJ0&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9MZ1SNWT0N5D
distributions:
  - platform: windows
    store: microsoft-store
    id: 9MZ1SNWT0N5D
    url: https://apps.microsoft.com/detail/9MZ1SNWT0N5D?hl=en-US&gl=US
  - platform: macos
    store: direct
    id: powershell-macos
    url: https://learn.microsoft.com/en-us/powershell/scripting/install/install-powershell-on-macos?view=powershell-7.6
  - platform: linux
    store: direct
    id: powershell
    url: https://learn.microsoft.com/en-us/powershell/scripting/install/install-ubuntu?view=powershell-7.6
id: powershell
name: PowerShell
kind: app
ecosystem: desktop-apps
vendor: Microsoft Corporation
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: First-party sources checked 2026-12-10. The build’s default post-quantum key exchange remains unverified. Apple documents automatic X25519MLKEM768 in system TLS from iOS, iPadOS and macOS 26 when compatible endpoints use URLSession or Network.framework. This build’s use and negotiation are unverified.
  sources:
    - id: microsoft-2026
      url: https://www.microsoft.com/en-us/security/blog/2026/06/30/microsoft-advances-quantum-safe-security-as-the-risk-timeline-shifts/
      title: Accelerating the quantum-safe timeline
      published: 2026-06-30
      quote: we are acting on this shift by bringing our quantum-safe timeline forward
      accessed: 2026-12-10
    - id: microsoft-2025
      url: https://www.microsoft.com/en-us/security/blog/2025/08/20/quantum-safe-security-progress-towards-next-generation-cryptography/
      title: "Quantum-safe security: Progress towards next-generation cryptography"
      published: 2025-08-20
      quote: we previewed PQC capabilities for Windows Insiders and Linux
      accessed: 2026-12-10
    - id: apple-tls
      url: https://support.apple.com/en-us/122756
      title: Prepare your network for quantum-secure encryption in TLS
      published: 2026-06-18
      quote: TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3.
      accessed: 2026-12-10
  platform_evidence:
    - platform: linux
      status: unknown
      note: The build’s default network group was not established.
      source_refs: []
    - platform: macos
      status: unknown
      note: System TLS hybrid offer from macOS 26 if the app uses the documented APIs and a compatible server.
      source_refs:
        - apple-tls
    - platform: windows
      status: unknown
      note: The build’s default network group was not established.
      source_refs: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: PowerShell 7.6.0 uses .NET HttpClient for web requests. The default TLS key exchange remains unverified across operating systems.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://apps.microsoft.com/detail/9MZ1SNWT0N5D?hl=en-US&gl=US
priority: high
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/PowerShell/PowerShell/v7.6.0/src/Microsoft.PowerShell.Commands.Utility/commands/utility/WebCmdlet/Common/WebRequestPSCmdlet.Common.cs
    title: PowerShell web cmdlets
    published: null
    accessed: 2026-12-10
    quote: HttpClient client
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: PowerShell makes outbound HTTPS requests on Windows, macOS or Linux.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: First-party sources checked 2026-12-10. The build’s default post-quantum key exchange remains unverified. Apple documents automatic X25519MLKEM768 in system TLS from iOS, iPadOS and macOS 26 when compatible endpoints use URLSession or Network.framework. This build’s use and negotiation are unverified.
        source_refs: []
      - role: client
        capability: signatures
        status: unknown
        source_refs: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: PowerShell web cmdlets
    operation: tls
    plane: data
    applies_when: HTTPS in Invoke-WebRequest or Invoke-RestMethod on PowerShell 7.6.0.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: runtime/dotnet
        version_constraint: System.Net.Http.HttpClient in the running .NET runtime
        applies_when: HTTPS in Invoke-WebRequest or Invoke-RestMethod on PowerShell 7.6.0.
        feature: PowerShell web cmdlets
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: runtime/dotnet
        version_constraint: System.Net.Http.HttpClient in the running .NET runtime
        applies_when: HTTPS in Invoke-WebRequest or Invoke-RestMethod on PowerShell 7.6.0.
        feature: PowerShell web cmdlets
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

PowerShell 7.6.0 uses .NET HttpClient for web requests. The default TLS key exchange remains unverified across operating systems.

Microsoft publishes one PowerShell source tree and documents its Windows Store, macOS package and Ubuntu builds.
