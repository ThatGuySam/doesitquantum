---
schema_version: 3
description: "Outlook for Windows helps people manage email, meetings and calendar appointments."
description_source: https://raw.githubusercontent.com/OfficeDev/office-js-docs-pr/d1739b58867ca66aead7f28a4f06cbf3f9b20044/docs/outlook/outlook-add-ins-overview.md
latest_known_version: 1.2026.818.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9PCTGDFXVZLJ%2C9N7F2SM5D1LR%2C9MZ95KL8MR0L%2C9NM4T8B9JQZ1%2C9N1SV6841F0B%2C9PKL3H9LWMB7%2C9NRX63209R7B%2C9WZDNCRDK3WP%2C9WZDNCRFJ3PZ%2C9N4JH8NGJR9B&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9NRX63209R7B
distributions:
  - platform: windows
    store: microsoft-store
    id: 9NRX63209R7B
    url: https://apps.microsoft.com/detail/9NRX63209R7B?hl=en-US&gl=US
id: outlook-for-windows
name: Outlook for Windows
kind: app
ecosystem: desktop-apps
vendor: Microsoft Corporation
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: First-party sources checked 2026-12-10. The build’s default post-quantum key exchange remains unverified.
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
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The new Outlook for Windows uses WebView2 for its web client. The default TLS key exchange for those requests remains unverified.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://apps.microsoft.com/detail/9NRX63209R7B?hl=en-US&gl=US
priority: high
scope_sources:
  - id: trace-provider-1
    url: https://learn.microsoft.com/microsoft-365-apps/outlook
    title: Outlook for Windows web client
    published: null
    accessed: 2026-12-10
    quote: utilizes WebView2
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: Outlook for Windows connects to services over HTTPS. The embedded WebView2 client has a separate assessment.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: First-party sources checked 2026-12-10. The build’s default post-quantum key exchange remains unverified.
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
    label: Outlook for Windows web client
    operation: tls
    plane: data
    applies_when: HTTPS requests made by new Outlook through its embedded WebView2 Runtime.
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
        target: tool/edge-webview2
        version_constraint: Installed Microsoft Edge WebView2 Runtime
        applies_when: HTTPS requests made by new Outlook through its embedded WebView2 Runtime.
        feature: Outlook for Windows web client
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
        target: tool/edge-webview2
        version_constraint: Installed Microsoft Edge WebView2 Runtime
        applies_when: HTTPS requests made by new Outlook through its embedded WebView2 Runtime.
        feature: Outlook for Windows web client
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

The new Outlook for Windows uses WebView2 for its web client. The default TLS key exchange for those requests remains unverified.
