---
schema_version: 3
description: null
description_source: null
latest_known_version: 2.4.36.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9PCTGDFXVZLJ%2C9N7F2SM5D1LR%2C9MZ95KL8MR0L%2C9NM4T8B9JQZ1%2C9N1SV6841F0B%2C9PKL3H9LWMB7%2C9NRX63209R7B%2C9WZDNCRDK3WP%2C9WZDNCRFJ3PZ%2C9N4JH8NGJR9B&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9PCTGDFXVZLJ
distributions:
  - platform: windows
    store: microsoft-store
    id: 9PCTGDFXVZLJ
    url: https://apps.microsoft.com/detail/9PCTGDFXVZLJ?hl=en-US&gl=US
id: quick-share
name: Quick Share
kind: app
ecosystem: desktop-apps
vendor: Samsung Electronics Co, Ltd.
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
summary: Quick Share can create a link that the recipient opens in a browser. Browser TLS applies to that download. The app’s own key exchange remains unverified.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://apps.microsoft.com/detail/9PCTGDFXVZLJ?hl=en-US&gl=US
priority: high
scope_sources:
  - id: trace-provider-1
    url: https://www.samsung.com/us/support/answer/ANS10002958/
    title: Samsung Quick Share on Galaxy Book PC
    published: null
    accessed: 2026-12-10
    quote: Select Create link to send a link that can be opened using a web browser.
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: The Windows Quick Share app makes HTTPS requests. The recipient’s browser handles shared links separately.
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
    label: Browser retrieval of a Quick Share cloud link
    operation: tls
    plane: data
    applies_when: When the Galaxy Book Windows app creates a share link and the recipient opens its HTTPS URL in Microsoft Edge.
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
        version_constraint: Optional Create link mode in Samsung Quick Share for Windows
        applies_when: When the Galaxy Book Windows app creates a share link and the recipient opens its HTTPS URL in Microsoft Edge.
        feature: Browser retrieval of a Quick Share cloud link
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
        version_constraint: Optional Create link mode in Samsung Quick Share for Windows
        applies_when: When the Galaxy Book Windows app creates a share link and the recipient opens its HTTPS URL in Microsoft Edge.
        feature: Browser retrieval of a Quick Share cloud link
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

Quick Share can create a link that the recipient opens in a browser. Browser TLS applies to that download. The app’s own key exchange remains unverified.
