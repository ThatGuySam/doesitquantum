---
schema_version: 2
id: "macos-13"
name: "macOS 13"
kind: "os"
ecosystem: "os"
vendor: "Apple"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "needs-info"
  since_version: null
  algorithm: null
  note: "Apple’s initial macOS 13 source ships an OpenSSH version whose upstream default is hybrid. Apple places the system TLS default in the 26 generation."
  sources:
    - url: "https://raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-281.40.2/openssh/version.h"
      title: "raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-281.40.2/openssh/version.h"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSH_9.0\""
    - url: "https://raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-130/release.json"
      title: "raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-130/release.json"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSH-281.40.2"
    - url: "https://developer.apple.com/videos/play/wwdc2025/314/"
      title: "Get ahead with quantum-secure cryptography - WWDC25 - Videos - Apple Developer"
      published: null
      accessed: "2026-12-03"
      quote: "Starting in iOS 26, quantum-secure encryption in TLS is enabled by default on Apple operating systems"
    - url: "https://www.openssh.org/pq.html"
      title: "OpenSSH Post-Quantum Cryptography"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0"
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
  - url: https://raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-281.40.2/openssh/version.h
    title: raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-281.40.2/openssh/version.h
    published: null
    accessed: '2026-12-03'
    quote: OpenSSH_9.0"
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-130/release.json
    title: raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-130/release.json
    published: null
    accessed: '2026-12-03'
    quote: OpenSSH-281.40.2
    id: key-exchange-2
  - url: https://developer.apple.com/videos/play/wwdc2025/314/
    title: Get ahead with quantum-secure cryptography - WWDC25 - Videos - Apple Developer
    published: null
    accessed: '2026-12-03'
    quote: Starting in iOS 26, quantum-secure encryption in TLS is enabled by default on Apple operating systems
    id: key-exchange-3
  - url: https://www.openssh.org/pq.html
    title: OpenSSH Post-Quantum Cryptography
    published: null
    accessed: '2026-12-03'
    quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
    id: key-exchange-4
  - id: ssh-default
    url: https://www.openssh.org/pq.html
    title: OpenSSH post-quantum cryptography
    quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
    published: null
    accessed: '2026-12-03'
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
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Apple’s cited default starts with the 26 release family. The default for this release has not been established.
        source_refs:
          - key-exchange-3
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
          - key-exchange-3
        selection: selected
        evaluation:
          status: unresolved
          note: Apple’s networking APIs supply the documented client path. Check which APIs the application uses.
  - id: openssh-client
    label: Bundled OpenSSH client transport
    operation: ssh
    plane: data
    applies_when: Check system TLS separately from iMessage PQ3 and third-party TLS stacks.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
      - ssh-default
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: The bundled OpenSSH release is on a line with default hybrid SSH. Keep its default preference and use a compatible peer.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - ssh-default
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: openssh-client
        target: tool/openssh-client
        version_constraint: OpenSSH 9.0 or later
        applies_when: Check system TLS separately from iMessage PQ3 and third-party TLS stacks.
        feature: Apple’s bundled SSH implementation
        source_refs:
          - key-exchange-1
          - ssh-default
        selection: selected
        evaluation:
          status: unresolved
          note: Apple’s tagged OpenSSH release supplies this client transport.
---

Check system TLS separately from iMessage PQ3 and third-party TLS stacks.
