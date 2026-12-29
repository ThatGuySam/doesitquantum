---
schema_version: 3
description: "Blender is an open source suite for 3D modeling, animation and rendering."
description_source: https://raw.githubusercontent.com/blender/blender/c02872fa9bb10f199691b3a8fba99e81fd78694c/README.md
latest_known_version: 5.3.1.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9WZDNCRFJ3L1%2C9WZDNCRFJ41Q%2C9WZDNCRFJ4P8%2C9P6PMZTM93LR%2C9NBLGGH4VVNH%2C9WZDNCRFJ15T%2C9NDJWKSTBT25%2C9PP3C07GTVRH%2C9WZDNCRFJBH4%2C9NBLGGH67WLK&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9PP3C07GTVRH
distributions:
  - platform: windows
    store: microsoft-store
    id: 9PP3C07GTVRH
    url: https://apps.microsoft.com/detail/9PP3C07GTVRH?hl=en-US&gl=US
  - platform: macos
    store: direct
    id: blender-macos
    url: https://download.blender.org/release/Blender4.5/
  - platform: linux
    store: snap
    id: blender
    url: https://snapcraft.io/blender
id: blender
name: Blender
kind: app
ecosystem: desktop-apps
vendor: Blender Foundation
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Blender uses its Python downloader to fetch remote extensions. The default TLS key exchange for those downloads remains unverified.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://apps.microsoft.com/detail/9PP3C07GTVRH?hl=en-US&gl=US
priority: high
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/blender/blender/main/scripts/addons_core/bl_pkg/cli/blender_ext.py
    title: Blender remote extensions
    published: null
    accessed: 2026-12-10
    quote: from urllib.request import urlopen
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: Blender connects to a remote extension repository over HTTPS.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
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
    label: Blender remote extensions
    operation: tls
    plane: data
    applies_when: HTTPS requests to extension repositories using Blender’s built-in Python downloader.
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
        target: runtime/python
        version_constraint: Bundled CPython urllib and ssl
        applies_when: HTTPS requests to extension repositories using Blender’s built-in Python downloader.
        feature: Blender remote extensions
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
        target: runtime/python
        version_constraint: Bundled CPython urllib and ssl
        applies_when: HTTPS requests to extension repositories using Blender’s built-in Python downloader.
        feature: Blender remote extensions
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

Blender uses its Python downloader to fetch remote extensions. The default TLS key exchange for those downloads remains unverified.

The Blender project publishes one source tree and a Buildbot process for the Windows Store MSIX. Blender distributes macOS builds directly and publishes the Linux Snap.
