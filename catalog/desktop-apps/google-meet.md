---
schema_version: 3
description: Google Meet offers an installable progressive web app for desktop video meetings.
description_source: https://support.google.com/meet/answer/10708569
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The publisher confirms the product and its use, and post-quantum capabilities are unverified.
aliases: []
registry: direct/meet.google.com
distributions:
  - platform: windows
    store: direct
    id: meet.google.com
    url: https://meet.google.com/
  - platform: macos
    store: direct
    id: meet.google.com-macos
    url: https://meet.google.com/
  - platform: linux
    store: direct
    id: meet.google.com-linux
    url: https://meet.google.com/
id: google-meet
name: Google Meet for desktop
kind: app
priority: high
ecosystem: desktop-apps
vendor: Google LLC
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
summary: Google Meet offers an installable progressive web app for desktop video meetings.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://support.google.com/meet/answer/10708569
scope_sources:
  - id: trace-provider-1
    url: https://support.google.com/meet/answer/10708569
    title: Google Meet PWA browser transport
    published: null
    accessed: 2026-12-10
    quote: must run on Google Chrome version 73 and up
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: Google Meet offers an installable progressive web app for desktop video meetings.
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
    label: Google Meet PWA browser transport
    operation: tls
    plane: data
    applies_when: HTTPS requests from the installed Google Meet PWA in Chrome. Meeting media transport has its own configuration.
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
        target: tool/chrome
        version_constraint: Chrome version hosting the PWA
        applies_when: HTTPS requests from the installed Google Meet PWA in Chrome. Meeting media transport has its own configuration.
        feature: Google Meet PWA browser transport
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
        target: tool/chrome
        version_constraint: Chrome version hosting the PWA
        applies_when: HTTPS requests from the installed Google Meet PWA in Chrome. Meeting media transport has its own configuration.
        feature: Google Meet PWA browser transport
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
dependencies:
  - target: tool/chrome
    constraint: HTTPS runtime for the installed PWA, scoped to the selected Chrome version. Meeting media uses a separate transport.
    usage: possible
    basis: declared
    relationship: context
    scope: HTTPS runtime for the installed PWA, scoped to the selected Chrome version. Meeting media uses a separate transport.
    source: https://support.google.com/meet/answer/10708569
---

Google Meet offers an installable progressive web app for desktop video meetings.
