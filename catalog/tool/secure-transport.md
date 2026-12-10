---
schema_version: 3
description: Secure Transport is Apple's older system API for TLS connections.
description_source: https://developer.apple.com/videos/play/wwdc2025/314/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "secure-transport"
name: "Secure Transport"
kind: "software"
ecosystem: "tool"
vendor: "Apple"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "Apple directs callers to its modern networking APIs for PQ TLS."
  sources:
    - url: "https://developer.apple.com/videos/play/wwdc2025/314/"
      title: "Get ahead with quantum-secure cryptography - WWDC25 - Videos - Apple Developer"
      published: null
      accessed: "2026-12-03"
      quote: "Secure Transport, as these will not support quantum-secure TLS."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No PQ signature path was established for legacy Secure Transport."
  sources: []
summary: "Migrate legacy Secure Transport clients to Network.framework or URLSession."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://developer.apple.com/videos/play/wwdc2025/314/
    title: Get ahead with quantum-secure cryptography - WWDC25 - Videos - Apple Developer
    published: null
    accessed: '2026-12-03'
    quote: Secure Transport, as these will not support quantum-secure TLS.
    id: key-exchange-1
scopes:
  - id: tls
    label: Apple legacy Secure Transport TLS
    operation: tls
    plane: data
    applies_when: Apps using Secure Transport rather than Apple’s modern system networking APIs.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: client
        capability: key_exchange
        status: not-pq
        note: Apple directs callers to its modern networking APIs for PQ TLS.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: server
        capability: key_exchange
        status: not-pq
        note: Apple directs callers to its modern networking APIs for PQ TLS.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Migrate legacy Secure Transport clients to Network.framework or URLSession.
