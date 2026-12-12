---
id: macos
name: macOS
kind: os
ecosystem: os
vendor: Apple
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: pq-default
  since_version: "26"
  algorithm: X25519MLKEM768
  note: "inherits from: network-framework >= 26 for system TLS clients. The initial macOS 26 release ships OpenSSH 10.0p2 (ML-KEM preferred upstream)."
  sources:
    - url: https://support.apple.com/en-us/122756
      title: Prepare your network for quantum-secure encryption in TLS - Apple Support
      published: null
      accessed: 2026-12-03
      quote: TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3
    - url: https://raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-354.0.3/openssh/version.h
      title: raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-354.0.3/openssh/version.h
      published: null
      accessed: 2026-12-03
      quote: OpenSSH_10.0"
    - url: https://raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-260/release.json
      title: raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-260/release.json
      published: null
      accessed: 2026-12-03
      quote: OpenSSH-354.0.3
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Apple documents ML-DSA through explicit CryptoKit calls and hybrid key exchange in the OS TLS stack. The TLS server-authentication signature preferences of the shipping Apple stack were not established. The bundled SSH client is a separate operation.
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
summary: macOS 26 system TLS clients offer hybrid ML-KEM by default. Application-provided TLS stacks can differ. Post-quantum system TLS authentication remains unverified.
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
  - url: https://raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-354.0.3/openssh/version.h
    title: raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-354.0.3/openssh/version.h
    published: null
    accessed: 2026-12-03
    quote: OpenSSH_10.0"
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-260/release.json
    title: raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-260/release.json
    published: null
    accessed: 2026-12-03
    quote: OpenSSH-354.0.3
    id: key-exchange-3
  - url: https://help.apple.com/pdf/security/en_US/apple-platform-security-guide.pdf
    title: Apple Platform Security · Quantum-secure cryptography on Apple devices
    published: null
    accessed: 2026-12-03
    quote: developers can use ML-DSA-65 and ML-DSA-87.
    id: signatures-1
  - id: ssh-default
    url: https://www.openssh.org/pq.html
    title: OpenSSH post-quantum cryptography
    quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
    published: null
    accessed: 2026-12-03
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
      - key-exchange-3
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
      - signatures-1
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
          - key-exchange-2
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
          - key-exchange-2
          - ssh-default
        selection: selected
        evaluation:
          status: unresolved
          note: Apple’s tagged OpenSSH release supplies this client transport.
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
description: macOS is Apple's operating system for Mac computers.
description_source: https://www.apple.com/macos/
latest_known_version: "27.2.1"
latest_known_version_source: https://support.apple.com/en-us/100100
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases:
  - os/macos-13
  - os/macos-14
  - os/macos-15
  - os/macos-26
versions:
  - version: "13"
    released: null
    source: https://support.apple.com/en-us/100100
    key_exchange:
      status: needs-info
      since_version: null
      algorithm: null
      note: Apple’s initial macOS 13 source ships an OpenSSH version whose upstream default is hybrid. Apple places the system TLS default in the 26 generation.
      sources:
        - url: https://raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-281.40.2/openssh/version.h
          title: raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-281.40.2/openssh/version.h
          published: null
          accessed: 2026-12-03
          quote: OpenSSH_9.0"
        - url: https://raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-130/release.json
          title: raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-130/release.json
          published: null
          accessed: 2026-12-03
          quote: OpenSSH-281.40.2
        - url: https://developer.apple.com/videos/play/wwdc2025/314/
          title: Get ahead with quantum-secure cryptography - WWDC25 - Videos - Apple Developer
          published: null
          accessed: 2026-12-03
          quote: Starting in iOS 26, quantum-secure encryption in TLS is enabled by default on Apple operating systems
        - url: https://www.openssh.org/pq.html
          title: OpenSSH Post-Quantum Cryptography
          published: null
          accessed: 2026-12-03
          quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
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
    headline_scope: tls
    scope_sources:
      - url: https://raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-281.40.2/openssh/version.h
        title: raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-281.40.2/openssh/version.h
        published: null
        accessed: 2026-12-03
        quote: OpenSSH_9.0"
        id: key-exchange-1
      - url: https://raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-130/release.json
        title: raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-130/release.json
        published: null
        accessed: 2026-12-03
        quote: OpenSSH-281.40.2
        id: key-exchange-2
      - url: https://developer.apple.com/videos/play/wwdc2025/314/
        title: Get ahead with quantum-secure cryptography - WWDC25 - Videos - Apple Developer
        published: null
        accessed: 2026-12-03
        quote: Starting in iOS 26, quantum-secure encryption in TLS is enabled by default on Apple operating systems
        id: key-exchange-3
      - url: https://www.openssh.org/pq.html
        title: OpenSSH Post-Quantum Cryptography
        published: null
        accessed: 2026-12-03
        quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
        id: key-exchange-4
      - id: ssh-default
        url: https://www.openssh.org/pq.html
        title: OpenSSH post-quantum cryptography
        quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
        published: null
        accessed: 2026-12-03
  - version: "14"
    released: null
    source: https://support.apple.com/en-us/100100
    key_exchange:
      status: needs-info
      since_version: null
      algorithm: null
      note: Apple’s initial macOS 14 source ships an OpenSSH version whose upstream default is hybrid. Apple places the system TLS default in the 26 generation.
      sources:
        - url: https://raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-319/openssh/version.h
          title: raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-319/openssh/version.h
          published: null
          accessed: 2026-12-03
          quote: OpenSSH_9.3"
        - url: https://raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-140/release.json
          title: raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-140/release.json
          published: null
          accessed: 2026-12-03
          quote: OpenSSH-319
        - url: https://developer.apple.com/videos/play/wwdc2025/314/
          title: Get ahead with quantum-secure cryptography - WWDC25 - Videos - Apple Developer
          published: null
          accessed: 2026-12-03
          quote: Starting in iOS 26, quantum-secure encryption in TLS is enabled by default on Apple operating systems
        - url: https://www.openssh.org/pq.html
          title: OpenSSH Post-Quantum Cryptography
          published: null
          accessed: 2026-12-03
          quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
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
    headline_scope: tls
    scope_sources:
      - url: https://raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-319/openssh/version.h
        title: raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-319/openssh/version.h
        published: null
        accessed: 2026-12-03
        quote: OpenSSH_9.3"
        id: key-exchange-1
      - url: https://raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-140/release.json
        title: raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-140/release.json
        published: null
        accessed: 2026-12-03
        quote: OpenSSH-319
        id: key-exchange-2
      - url: https://developer.apple.com/videos/play/wwdc2025/314/
        title: Get ahead with quantum-secure cryptography - WWDC25 - Videos - Apple Developer
        published: null
        accessed: 2026-12-03
        quote: Starting in iOS 26, quantum-secure encryption in TLS is enabled by default on Apple operating systems
        id: key-exchange-3
      - url: https://www.openssh.org/pq.html
        title: OpenSSH Post-Quantum Cryptography
        published: null
        accessed: 2026-12-03
        quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
        id: key-exchange-4
      - id: ssh-default
        url: https://www.openssh.org/pq.html
        title: OpenSSH post-quantum cryptography
        quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
        published: null
        accessed: 2026-12-03
  - version: "15"
    released: null
    source: https://support.apple.com/en-us/100100
    key_exchange:
      status: needs-info
      since_version: null
      algorithm: null
      note: Apple’s initial macOS 15 source ships an OpenSSH version whose upstream default is hybrid. Apple places the system TLS default in the 26 generation.
      sources:
        - url: https://raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-341/openssh/version.h
          title: raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-341/openssh/version.h
          published: null
          accessed: 2026-12-03
          quote: OpenSSH_9.8"
        - url: https://raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-150/release.json
          title: raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-150/release.json
          published: null
          accessed: 2026-12-03
          quote: OpenSSH-341
        - url: https://developer.apple.com/videos/play/wwdc2025/314/
          title: Get ahead with quantum-secure cryptography - WWDC25 - Videos - Apple Developer
          published: null
          accessed: 2026-12-03
          quote: Starting in iOS 26, quantum-secure encryption in TLS is enabled by default on Apple operating systems
        - url: https://www.openssh.org/pq.html
          title: OpenSSH Post-Quantum Cryptography
          published: null
          accessed: 2026-12-03
          quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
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
    headline_scope: tls
    scope_sources:
      - url: https://raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-341/openssh/version.h
        title: raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-341/openssh/version.h
        published: null
        accessed: 2026-12-03
        quote: OpenSSH_9.8"
        id: key-exchange-1
      - url: https://raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-150/release.json
        title: raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-150/release.json
        published: null
        accessed: 2026-12-03
        quote: OpenSSH-341
        id: key-exchange-2
      - url: https://developer.apple.com/videos/play/wwdc2025/314/
        title: Get ahead with quantum-secure cryptography - WWDC25 - Videos - Apple Developer
        published: null
        accessed: 2026-12-03
        quote: Starting in iOS 26, quantum-secure encryption in TLS is enabled by default on Apple operating systems
        id: key-exchange-3
      - url: https://www.openssh.org/pq.html
        title: OpenSSH Post-Quantum Cryptography
        published: null
        accessed: 2026-12-03
        quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
        id: key-exchange-4
      - id: ssh-default
        url: https://www.openssh.org/pq.html
        title: OpenSSH post-quantum cryptography
        quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
        published: null
        accessed: 2026-12-03
  - version: "26"
    released: null
    source: https://support.apple.com/en-us/100100
    key_exchange:
      status: pq-default
      since_version: "26"
      algorithm: X25519MLKEM768
      note: "inherits from: network-framework >= 26 for system TLS clients. The initial macOS 26 release ships OpenSSH 10.0p2 (ML-KEM preferred upstream)."
      sources:
        - url: https://support.apple.com/en-us/122756
          title: Prepare your network for quantum-secure encryption in TLS - Apple Support
          published: null
          accessed: 2026-12-03
          quote: TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3
        - url: https://raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-354.0.3/openssh/version.h
          title: raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-354.0.3/openssh/version.h
          published: null
          accessed: 2026-12-03
          quote: OpenSSH_10.0"
        - url: https://raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-260/release.json
          title: raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-260/release.json
          published: null
          accessed: 2026-12-03
          quote: OpenSSH-354.0.3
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
          - key-exchange-3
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
          - signatures-1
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
              - key-exchange-2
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
              - key-exchange-2
              - ssh-default
            selection: selected
            evaluation:
              status: unresolved
              note: Apple’s tagged OpenSSH release supplies this client transport.
    headline_scope: tls
    scope_sources:
      - url: https://support.apple.com/en-us/122756
        title: Prepare your network for quantum-secure encryption in TLS - Apple Support
        published: null
        accessed: 2026-12-03
        quote: TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3
        id: key-exchange-1
      - url: https://raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-354.0.3/openssh/version.h
        title: raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-354.0.3/openssh/version.h
        published: null
        accessed: 2026-12-03
        quote: OpenSSH_10.0"
        id: key-exchange-2
      - url: https://raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-260/release.json
        title: raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-260/release.json
        published: null
        accessed: 2026-12-03
        quote: OpenSSH-354.0.3
        id: key-exchange-3
      - url: https://help.apple.com/pdf/security/en_US/apple-platform-security-guide.pdf
        title: Apple Platform Security · Quantum-secure cryptography on Apple devices
        published: null
        accessed: 2026-12-03
        quote: developers can use ML-DSA-65 and ML-DSA-87.
        id: signatures-1
      - id: ssh-default
        url: https://www.openssh.org/pq.html
        title: OpenSSH post-quantum cryptography
        quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
        published: null
        accessed: 2026-12-03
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

macOS 26 system TLS clients offer hybrid ML-KEM by default. Application-provided TLS stacks can differ. Post-quantum system TLS authentication remains unverified.

## Official statements

- [Prepare your network for quantum-secure encryption in TLS - Apple Support](<https://support.apple.com/en-us/122756>) · 2026-06-18
- [Get ahead with quantum-secure cryptography](<https://developer.apple.com/videos/play/wwdc2025/314/>) · read 2026-12-03

## Official statements

- [Prepare your network for quantum-secure encryption in TLS - Apple Support](<https://support.apple.com/en-us/122756>) · 2026-06-18
- [Get ahead with quantum-secure cryptography](<https://developer.apple.com/videos/play/wwdc2025/314/>) · read 2026-12-03
