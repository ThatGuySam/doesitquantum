---
schema_version: 2
id: "ios-17"
name: "iOS 17"
kind: "os"
ecosystem: "os"
vendor: "Apple"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "inherits from: network-framework for system TLS; Apple places the system default in 26; earlier opt-in availability is unverified."
  sources:
    - url: "https://developer.apple.com/videos/play/wwdc2025/314/"
      title: "Get ahead with quantum-secure cryptography - WWDC25 - Videos - Apple Developer"
      published: null
      accessed: "2026-12-03"
      quote: "Starting in iOS 26, quantum-secure encryption in TLS is enabled by default on Apple operating systems"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Default TLS certificate authentication for this OS release was not established."
  sources: []
summary: "Check system TLS separately from iMessage PQ3 and third-party TLS stacks."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://developer.apple.com/videos/play/wwdc2025/314/
    title: Get ahead with quantum-secure cryptography - WWDC25 - Videos - Apple Developer
    published: null
    accessed: '2026-12-03'
    quote: Starting in iOS 26, quantum-secure encryption in TLS is enabled by default on Apple operating systems
    id: key-exchange-1
scopes:
  - id: tls
    label: System networking outbound TLS
    operation: tls
    plane: data
    applies_when: Apple system networking APIs on this OS release. App-supplied TLS and inbound listeners require separate evidence.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - key-exchange-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Apple’s cited default starts with the 26 release family. The default for this release has not been established.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: network-framework
        target: tool/network-framework
        version_constraint: System networking provided with the named OS release
        applies_when: Apple system networking APIs on this OS release. App-supplied TLS and inbound listeners require separate evidence.
        feature: Apple system networking TLS implementation
        source_refs:
          - key-exchange-1
        selection: selected
        evaluation:
          status: unresolved
          note: Apple’s networking APIs supply the documented client path. Check which APIs the application uses.
---

Check system TLS separately from iMessage PQ3 and third-party TLS stacks.
