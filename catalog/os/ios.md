---
id: ios
name: iOS
kind: os
ecosystem: os
vendor: Apple
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: pq-default
  since_version: "26"
  algorithm: X25519MLKEM768
  note: "inherits from: network-framework >= 26 for system TLS clients"
  sources:
    - url: https://support.apple.com/en-us/122756
      title: Prepare your network for quantum-secure encryption in TLS - Apple Support
      published: null
      accessed: 2026-12-03
      quote: TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3
    - url: https://help.apple.com/pdf/security/en_US/apple-platform-security-guide.pdf
      title: Apple Platform Security · Quantum-secure cryptography on Apple devices
      published: null
      accessed: 2026-12-03
      quote: is enabled by default for URLSession framework and the Network APIs.
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Apple documents the CryptoKit ML-DSA API for apps that explicitly use it and the default X25519MLKEM768 TLS key share. These establish application signing and TLS key exchange respectively. The signature schemes accepted for TLS server authentication by the shipping iOS stack remain unverified.
  sources:
    - url: https://developer.apple.com/videos/play/wwdc2025/314/
      title: Apple WWDC25 — Get ahead with quantum-secure cryptography
      published: null
      accessed: 2026-12-11
      quote: CryptoKit now also supports ML-DSA as a signature API.
    - url: https://support.apple.com/en-us/122756
      title: Apple — Prepare your network for quantum-secure encryption in TLS
      published: null
      accessed: 2026-12-11
      quote: Servers can select X25519MLKEM768 if they support it
summary: iOS 26 system TLS clients offer hybrid ML-KEM by default. CryptoKit’s ML-DSA API alone does not establish post-quantum TLS authentication.
last_verified: 2026-12-11
confidence: primary
statement_hosts:
  - support.apple.com
  - developer.apple.com
statements:
  - url: https://support.apple.com/en-us/122756
    title: Prepare your network for quantum-secure encryption in TLS - Apple Support
    publisher: Apple
    published: 2026-06-18
    accessed: 2026-12-03
    kind: documentation
    quote: In iOS 26, iPadOS 26, macOS Tahoe 26, and visionOS 26, TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3.
  - url: https://developer.apple.com/videos/play/wwdc2025/314/
    title: Get ahead with quantum-secure cryptography
    published: null
    accessed: 2026-12-03
    quote: CryptoKit now also supports ML-DSA as a signature API.
    publisher: Apple
    kind: documentation
headline_scope: tls
scope_sources:
  - url: https://support.apple.com/en-us/122756
    title: Prepare your network for quantum-secure encryption in TLS - Apple Support
    published: null
    accessed: 2026-12-03
    quote: TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3
    id: key-exchange-1
  - url: https://help.apple.com/pdf/security/en_US/apple-platform-security-guide.pdf
    title: Apple Platform Security · Quantum-secure cryptography on Apple devices
    published: null
    accessed: 2026-12-03
    quote: is enabled by default for URLSession framework and the Network APIs.
    id: key-exchange-2
  - url: https://help.apple.com/pdf/security/en_US/apple-platform-security-guide.pdf
    title: Apple Platform Security · Quantum-secure cryptography on Apple devices
    published: null
    accessed: 2026-12-03
    quote: developers can use ML-DSA-65 and ML-DSA-87.
    id: signatures-1
  - id: search-signatures-1
    url: https://developer.apple.com/videos/play/wwdc2025/314/
    title: Apple WWDC25 — Get ahead with quantum-secure cryptography
    published: null
    accessed: 2026-12-11
    quote: CryptoKit now also supports ML-DSA as a signature API.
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
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: Apple documents that connections using the 26-release system networking APIs advertise a hybrid TLS key share.
        basis: primary
        since_version: null
        algorithm: null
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
  - id: cryptokit-signing
    label: CryptoKit application signing
    operation: code-signing
    plane: at-rest
    roles:
      - local
    applies_when: App code must explicitly use CryptoKit’s ML-DSA signature API.
    role_coverage: complete
    role_source_refs:
      - search-signatures-1
    claims:
      - role: local
        capability: signatures
        status: pq-opt-in
        note: App code must explicitly use CryptoKit’s ML-DSA signature API.
        basis: primary
        since_version: "26"
        algorithm: ML-DSA
        source_refs:
          - search-signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
schema_version: 3
description: iOS is Apple's operating system for iPhone.
description_source: https://www.apple.com/ios/
latest_known_version: "27.2.1"
latest_known_version_source: https://support.apple.com/en-us/100100
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases:
  - os/ios-17
  - os/ios-18
  - os/ios-26
versions:
  - version: "17"
    released: null
    source: https://support.apple.com/en-us/100100
    key_exchange:
      status: unknown
      since_version: null
      algorithm: null
      note: "inherits from: network-framework for system TLS; Apple places the system default in 26; earlier opt-in availability is unverified."
      sources:
        - url: https://developer.apple.com/videos/play/wwdc2025/314/
          title: Get ahead with quantum-secure cryptography - WWDC25 - Videos - Apple Developer
          published: null
          accessed: 2026-12-03
          quote: Starting in iOS 26, quantum-secure encryption in TLS is enabled by default on Apple operating systems
    signatures:
      status: unknown
      since_version: null
      algorithm: null
      note: Default TLS certificate authentication for this OS release was not established.
      sources: []
    summary: Check system TLS separately from iMessage PQ3 and third-party TLS stacks.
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
    headline_scope: tls
    scope_sources:
      - url: https://developer.apple.com/videos/play/wwdc2025/314/
        title: Get ahead with quantum-secure cryptography - WWDC25 - Videos - Apple Developer
        published: null
        accessed: 2026-12-03
        quote: Starting in iOS 26, quantum-secure encryption in TLS is enabled by default on Apple operating systems
        id: key-exchange-1
  - version: "18"
    released: null
    source: https://support.apple.com/en-us/100100
    key_exchange:
      status: unknown
      since_version: null
      algorithm: null
      note: "inherits from: network-framework for system TLS; Apple places the system default in 26; earlier opt-in availability is unverified."
      sources:
        - url: https://developer.apple.com/videos/play/wwdc2025/314/
          title: Get ahead with quantum-secure cryptography - WWDC25 - Videos - Apple Developer
          published: null
          accessed: 2026-12-03
          quote: Starting in iOS 26, quantum-secure encryption in TLS is enabled by default on Apple operating systems
    signatures:
      status: unknown
      since_version: null
      algorithm: null
      note: Default TLS certificate authentication for this OS release was not established.
      sources: []
    summary: Check system TLS separately from iMessage PQ3 and third-party TLS stacks.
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
    headline_scope: tls
    scope_sources:
      - url: https://developer.apple.com/videos/play/wwdc2025/314/
        title: Get ahead with quantum-secure cryptography - WWDC25 - Videos - Apple Developer
        published: null
        accessed: 2026-12-03
        quote: Starting in iOS 26, quantum-secure encryption in TLS is enabled by default on Apple operating systems
        id: key-exchange-1
  - version: "26"
    released: null
    source: https://support.apple.com/en-us/100100
    key_exchange:
      status: pq-default
      since_version: "26"
      algorithm: X25519MLKEM768
      note: "inherits from: network-framework >= 26 for system TLS clients"
      sources:
        - url: https://support.apple.com/en-us/122756
          title: Prepare your network for quantum-secure encryption in TLS - Apple Support
          published: null
          accessed: 2026-12-03
          quote: TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3
        - url: https://help.apple.com/pdf/security/en_US/apple-platform-security-guide.pdf
          title: Apple Platform Security · Quantum-secure cryptography on Apple devices
          published: null
          accessed: 2026-12-03
          quote: is enabled by default for URLSession framework and the Network APIs.
    signatures:
      status: unknown
      since_version: null
      algorithm: null
      note: TLS certificate authentication is unverified; CryptoKit separately exposes ML-DSA-65 and ML-DSA-87.
      sources:
        - url: https://help.apple.com/pdf/security/en_US/apple-platform-security-guide.pdf
          title: Apple Platform Security · Quantum-secure cryptography on Apple devices
          published: null
          accessed: 2026-12-03
          quote: developers can use ML-DSA-65 and ML-DSA-87.
    summary: Check system TLS separately from iMessage PQ3 and third-party TLS stacks.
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
          - signatures-1
        claims:
          - role: client
            capability: key_exchange
            status: pq-default
            note: Apple documents that connections using the 26-release system networking APIs advertise a hybrid TLS key share.
            basis: primary
            since_version: null
            algorithm: null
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
    headline_scope: tls
    scope_sources:
      - url: https://support.apple.com/en-us/122756
        title: Prepare your network for quantum-secure encryption in TLS - Apple Support
        published: null
        accessed: 2026-12-03
        quote: TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3
        id: key-exchange-1
      - url: https://help.apple.com/pdf/security/en_US/apple-platform-security-guide.pdf
        title: Apple Platform Security · Quantum-secure cryptography on Apple devices
        published: null
        accessed: 2026-12-03
        quote: is enabled by default for URLSession framework and the Network APIs.
        id: key-exchange-2
      - url: https://help.apple.com/pdf/security/en_US/apple-platform-security-guide.pdf
        title: Apple Platform Security · Quantum-secure cryptography on Apple devices
        published: null
        accessed: 2026-12-03
        quote: developers can use ML-DSA-65 and ML-DSA-87.
        id: signatures-1
    statements:
      - url: https://support.apple.com/en-us/122756
        title: Prepare your network for quantum-secure encryption in TLS - Apple Support
        publisher: Apple
        published: 2026-06-18
        accessed: 2026-12-03
        kind: documentation
        quote: In iOS 26, iPadOS 26, macOS Tahoe 26, and visionOS 26, TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3.
      - url: https://developer.apple.com/videos/play/wwdc2025/314/
        title: Get ahead with quantum-secure cryptography
        published: null
        accessed: 2026-12-03
        quote: CryptoKit now also supports ML-DSA as a signature API.
        publisher: Apple
        kind: documentation
    statement_hosts:
      - support.apple.com
      - developer.apple.com
---

iOS 26 system TLS clients offer hybrid ML-KEM by default. CryptoKit’s ML-DSA API alone does not establish post-quantum TLS authentication.

## Official statements

- [Prepare your network for quantum-secure encryption in TLS - Apple Support](<https://support.apple.com/en-us/122756>) · 2026-06-18
- [Get ahead with quantum-secure cryptography](<https://developer.apple.com/videos/play/wwdc2025/314/>) · read 2026-12-03

## Official statements

- [Prepare your network for quantum-secure encryption in TLS - Apple Support](<https://support.apple.com/en-us/122756>) · 2026-06-18
- [Get ahead with quantum-secure cryptography](<https://developer.apple.com/videos/play/wwdc2025/314/>) · read 2026-12-03
