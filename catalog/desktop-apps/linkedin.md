---
schema_version: 3
description: null
description_source: null
latest_known_version: 2025.1218.1800.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9NKRKS354G33%2C9PNTSCMCG01J%2C9P5TNM4TNGFV%2C9WZDNCRFJ4Q7%2C9P6R413Q490K%2C9MSMLRH6LZF3%2C9NH145MPG9KP%2C9MX1JCND7WKM%2C9MZ1SNWT0N5D%2C9NC3260BPBJ0&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9WZDNCRFJ4Q7
distributions:
  - platform: windows
    store: microsoft-store
    id: 9WZDNCRFJ4Q7
    url: https://apps.microsoft.com/detail/9WZDNCRFJ4Q7?hl=en-US&gl=US
id: linkedin
name: LinkedIn
kind: app
ecosystem: desktop-apps
vendor: LinkedIn
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: First-party sources checked 2026-12-10. The build’s default post-quantum key exchange remains unverified.
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: LinkedIn for Windows can redirect sign-in to a browser. The browser handles TLS for that page. The app’s own key exchange remains unverified.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://apps.microsoft.com/detail/9WZDNCRFJ4Q7?hl=en-US&gl=US
priority: high
scope_sources:
  - id: trace-provider-1
    url: https://www.linkedin.com/help/linkedin/answer/a1593535
    title: LinkedIn Windows Store app browser sign-in
    published: null
    accessed: 2026-12-10
    quote: You'll be redirected to sign in on the browser.
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: The LinkedIn Windows app makes its own HTTPS requests. Browser sign-in is assessed separately.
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
    label: Browser sign-in from the Windows app
    operation: tls
    plane: data
    applies_when: When the LinkedIn Windows app hands browser sign-in to Microsoft Edge and the browser opens the LinkedIn HTTPS sign-in page.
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
        target: tool/edge
        version_constraint: Optional external browser sign-in documented for the Windows Store app
        applies_when: When the LinkedIn Windows app hands browser sign-in to Microsoft Edge and the browser opens the LinkedIn HTTPS sign-in page.
        feature: Browser sign-in from the Windows app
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
        target: tool/edge
        version_constraint: Optional external browser sign-in documented for the Windows Store app
        applies_when: When the LinkedIn Windows app hands browser sign-in to Microsoft Edge and the browser opens the LinkedIn HTTPS sign-in page.
        feature: Browser sign-in from the Windows app
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

LinkedIn for Windows can redirect sign-in to a browser. The browser handles TLS for that page. The app’s own key exchange remains unverified.
