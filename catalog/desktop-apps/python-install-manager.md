---
schema_version: 3
description: "Python Install Manager installs and updates Python on Windows."
description_source: https://raw.githubusercontent.com/python/cpython/v3.15.3/Doc/using/windows.rst
latest_known_version: 26.5.240.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9NF8H0H7WMLT%2C9PF4KZ2VN4W9%2C9NXQXXLFST89%2C9MV0B5HZVK9Z%2C9NTXR16HNW1T%2C9WZDNCRDFNG7%2C9PM860492SZD%2C9NQ7512CXL7T%2C9P1J8S7CCWWT%2C9PNRBTZXMB4Z&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9NQ7512CXL7T
distributions:
  - platform: windows
    store: microsoft-store
    id: 9NQ7512CXL7T
    url: https://apps.microsoft.com/detail/9NQ7512CXL7T?hl=en-US&gl=US
id: python-install-manager
name: Python Install Manager
kind: app
ecosystem: desktop-apps
vendor: Python Software Foundation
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
summary: Python Install Manager can switch from BITS to WinHTTP for downloads. Its default TLS key exchange remains unverified.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://apps.microsoft.com/detail/9NQ7512CXL7T?hl=en-US&gl=US
priority: high
scope_sources:
  - id: trace-provider-1
    url: https://github.com/python/pymanager/releases/tag/26.2b1
    title: Python Install Manager 26.2b1 release notes on the WinHTTP fallback
    published: 2026-04-15
    accessed: 2026-12-29
    quote: Allow fallback to WinHTTP if BITS reports 'no internet'
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: Python Install Manager downloads packages over HTTPS. The WinHTTP fallback has a separate assessment.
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
    label: Python Install Manager WinHTTP fallback
    operation: tls
    plane: data
    applies_when: HTTPS downloads when the installer falls back from BITS to WinHTTP.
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
        target: tool/winhttp
        version_constraint: WinHTTP on the installed Windows release
        applies_when: HTTPS downloads when the installer falls back from BITS to WinHTTP.
        feature: Python Install Manager WinHTTP fallback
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
        target: tool/winhttp
        version_constraint: WinHTTP on the installed Windows release
        applies_when: HTTPS downloads when the installer falls back from BITS to WinHTTP.
        feature: Python Install Manager WinHTTP fallback
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

Python Install Manager can switch from BITS to WinHTTP for downloads. Its default TLS key exchange remains unverified.
