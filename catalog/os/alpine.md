---
id: alpine
name: Alpine Linux
kind: os
ecosystem: os
vendor: Alpine Linux
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: pq-default
  since_version: "3.22"
  algorithm: X25519MLKEM768
  note: "inherits from: openssl 3.5.10-r0 (library default inferred from package and upstream policy), OpenSSH 10.3_p1-r2 (ML-KEM + X25519 preferred upstream)."
  sources:
    - url: https://pkgs.alpinelinux.org/package/v3.24/main/x86_64/openssl
      title: openssl - Alpine Linux packages
      published: null
      accessed: 2026-12-03
      quote: Version 3.5.10-r0
    - url: https://pkgs.alpinelinux.org/package/v3.24/main/x86_64/openssh
      title: openssh - Alpine Linux packages
      published: null
      accessed: 2026-12-03
      quote: Version 10.3_p1-r2
    - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
      title: SSL_CTX_set1_curves - OpenSSL Documentation
      published: null
      accessed: 2026-12-03
      quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
    - url: https://www.openssh.org/pq.html
      title: "OpenSSH: Post-Quantum Cryptography"
      published: null
      accessed: 2026-12-03
      quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
    - url: https://pkgs.alpinelinux.org/package/v3.22/main/x86_64/openssl
      title: openssl - Alpine Linux packages
      published: null
      accessed: 2026-12-03
      quote: Version 3.5.10-r0
    - url: https://pkgs.alpinelinux.org/package/v3.22/main/x86_64/openssh
      title: openssh - Alpine Linux packages
      published: null
      accessed: 2026-12-03
      quote: Version 10.0_p1-r11
signatures:
  status: pq-opt-in
  requires: [setting]
  since_version: null
  algorithm: ML-DSA
  note: "inherits from: openssl >= 3.5; TLS authentication needs a compatible certificate and policy."
  sources:
    - url: https://pkgs.alpinelinux.org/package/v3.24/main/x86_64/openssl
      title: openssl - Alpine Linux packages
      published: null
      accessed: 2026-12-03
      quote: Version 3.5.10-r0
    - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
      title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
      published: null
      accessed: 2026-12-03
      quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/doc/man3/SSL_CONF_cmd.pod"
      title: "OpenSSL 3.5.0 Certificate configuration"
      published: null
      accessed: "2026-12-28"
      quote: "B<Certificate>\n\nAttempts to use the file B<value> as the certificate for the appropriate\ncontext."
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "OpenSSL 3.5.0 TLS signature selection"
      published: null
      accessed: "2026-12-28"
      quote: "Choose an appropriate signature algorithm based on available certificates"
summary: Alpine 3.22+ packages OpenSSL 3.5 and OpenSSH 10.0+ with upstream hybrid key-exchange defaults. Compatible peers are required. Application settings can override them. ML-DSA TLS authentication needs certificates and setup.
last_verified: 2026-12-09
confidence: primary
headline_scope: tls
scope_sources:
  - url: https://pkgs.alpinelinux.org/package/v3.24/main/x86_64/openssl
    title: openssl - Alpine Linux packages
    published: null
    accessed: 2026-12-03
    quote: Version 3.5.10-r0
    id: key-exchange-1
  - url: https://pkgs.alpinelinux.org/package/v3.24/main/x86_64/openssh
    title: openssh - Alpine Linux packages
    published: null
    accessed: 2026-12-03
    quote: Version 10.3_p1-r2
    id: key-exchange-2
  - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
    title: SSL_CTX_set1_curves - OpenSSL Documentation
    published: null
    accessed: 2026-12-03
    quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
    id: key-exchange-3
  - url: https://www.openssh.org/pq.html
    title: "OpenSSH: Post-Quantum Cryptography"
    published: null
    accessed: 2026-12-03
    quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
    id: key-exchange-4
  - url: https://pkgs.alpinelinux.org/package/v3.24/main/x86_64/openssl
    title: openssl - Alpine Linux packages
    published: null
    accessed: 2026-12-03
    quote: Version 3.5.10-r0
    id: signatures-1
  - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
    title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
    published: null
    accessed: 2026-12-03
    quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    id: signatures-2
  - id: ssh-default
    url: https://www.openssh.org/pq.html
    title: OpenSSH post-quantum cryptography
    quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
    published: null
    accessed: 2026-12-03
scopes:
  - id: tls
    label: Packaged OpenSSL TLS
    operation: tls
    plane: data
    applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.5.10-r0 and the built-in TLS groups.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
      - signatures-1
      - signatures-2
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: The packaged OpenSSL default group list supplies a hybrid TLS key share on the client path.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-3
      - role: server
        capability: key_exchange
        status: needs-info
        note: The package supplies the hybrid group. Server selection depends on the application and peer.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-3
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: openssl
        target: tool/openssl
        version_constraint: OpenSSL 3.5 or later for built-in ML-KEM
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.5.10-r0 and the built-in TLS groups.
        feature: Packaged TLS group implementation
        source_refs:
          - key-exchange-1
          - key-exchange-3
        selection: selected
        evaluation:
          status: unresolved
          note: The named release packages a qualifying OpenSSL version. Check the consuming application’s effective configuration.
  - id: openssh-client
    label: Packaged OpenSSH client transport
    operation: ssh
    plane: data
    applies_when: The packaged OpenSSH 10.3_p1 client using its default KexAlgorithms with a compatible peer.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
      - signatures-1
      - signatures-2
      - ssh-default
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: OpenSSH defaults to a hybrid key exchange from 9.0. The cataloged client package is on a qualifying release.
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
        applies_when: The packaged OpenSSH 10.3_p1 client using its default KexAlgorithms with a compatible peer.
        feature: Packaged SSH client transport
        source_refs:
          - key-exchange-2
          - ssh-default
        selection: selected
        evaluation:
          status: unresolved
          note: The package provides the SSH client implementation for this scope.
schema_version: 3
description: Alpine Linux is a lightweight Linux distribution built around musl and BusyBox.
description_source: https://alpinelinux.org/about/
latest_known_version: "3.25.0"
latest_known_version_source: https://alpinelinux.org/releases/
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases:
  - os/alpine-3-20
  - os/alpine-3-21
  - os/alpine-3-22
  - os/alpine-3-23
  - os/alpine-3-24
versions:
  - version: "3.20"
    released: 2024-05-22
    source: https://alpinelinux.org/releases/
    key_exchange:
      status: needs-info
      since_version: null
      algorithm: null
      note: "inherits from: openssl 3.3.7-r0 (stock library predates built-in ML-KEM), OpenSSH 9.7_p1-r6 (sntrup761 + X25519 preferred upstream). Stock TLS and SSH have different defaults, so the OS-wide status depends on the connection."
      sources:
        - url: https://pkgs.alpinelinux.org/package/v3.20/main/x86_64/openssl
          title: openssl - Alpine Linux packages
          published: null
          accessed: 2026-12-03
          quote: Version 3.3.7-r0
        - url: https://pkgs.alpinelinux.org/package/v3.20/main/x86_64/openssh
          title: openssh - Alpine Linux packages
          published: null
          accessed: 2026-12-03
          quote: Version 9.7_p1-r6
        - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
          title: SSL_CTX_set1_curves - OpenSSL Documentation
          published: null
          accessed: 2026-12-03
          quote: Support for ML-KEM was added in OpenSSL 3.5.
        - url: https://www.openssh.org/pq.html
          title: "OpenSSH: Post-Quantum Cryptography"
          published: null
          accessed: 2026-12-03
          quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
    signatures:
      status: unknown
      since_version: null
      algorithm: null
      note: Default TLS certificate authentication for this OS release was not established.
      sources: []
    summary: The x86_64 main repository pairs OpenSSL 3.3.7-r0 with OpenSSH 9.7_p1-r6.
    scopes:
      - id: tls
        label: Packaged OpenSSL TLS
        operation: tls
        plane: data
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.3.7-r0 and the built-in TLS groups.
        roles:
          - client
          - server
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
        claims:
          - role: client
            capability: key_exchange
            status: not-pq
            note: Packaged OpenSSL 3.3.7-r0 predates built-in ML-KEM. This applies to applications that select the stock TLS provider.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
              - key-exchange-3
          - role: server
            capability: key_exchange
            status: not-pq
            note: Packaged OpenSSL 3.3.7-r0 predates built-in ML-KEM. This applies to applications that select the stock TLS provider.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
              - key-exchange-3
        dependency_review:
          key_exchange: partial
          signatures: unreviewed
        requirements:
          - id: requirement-1
            role: client
            capability: key_exchange
            group: openssl
            target: tool/openssl
            version_constraint: OpenSSL 3.5 or later for built-in ML-KEM
            applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.3.7-r0 and the built-in TLS groups.
            feature: Built-in TLS ML-KEM
            source_refs:
              - key-exchange-1
              - key-exchange-3
            selection: selected
            evaluation:
              status: blocked
              note: Packaged OpenSSL 3.3.7-r0 predates built-in ML-KEM. Use a compatible TLS build when this group is required.
              bound_version: 3.3.7-r0
              source_refs:
                - key-exchange-1
                - key-exchange-3
      - id: openssh-client
        label: Packaged OpenSSH client transport
        operation: ssh
        plane: data
        applies_when: The packaged OpenSSH 9.7_p1 client using its default KexAlgorithms with a compatible peer.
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
            note: OpenSSH defaults to a hybrid key exchange from 9.0. The cataloged client package is on a qualifying release.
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
            applies_when: The packaged OpenSSH 9.7_p1 client using its default KexAlgorithms with a compatible peer.
            feature: Packaged SSH client transport
            source_refs:
              - key-exchange-2
              - ssh-default
            selection: selected
            evaluation:
              status: unresolved
              note: The package provides the SSH client implementation for this scope.
    headline_scope: tls
    scope_sources:
      - url: https://pkgs.alpinelinux.org/package/v3.20/main/x86_64/openssl
        title: openssl - Alpine Linux packages
        published: null
        accessed: 2026-12-03
        quote: Version 3.3.7-r0
        id: key-exchange-1
      - url: https://pkgs.alpinelinux.org/package/v3.20/main/x86_64/openssh
        title: openssh - Alpine Linux packages
        published: null
        accessed: 2026-12-03
        quote: Version 9.7_p1-r6
        id: key-exchange-2
      - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
        title: SSL_CTX_set1_curves - OpenSSL Documentation
        published: null
        accessed: 2026-12-03
        quote: Support for ML-KEM was added in OpenSSL 3.5.
        id: key-exchange-3
      - url: https://www.openssh.org/pq.html
        title: "OpenSSH: Post-Quantum Cryptography"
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
  - version: "3.21"
    released: 2024-12-05
    source: https://alpinelinux.org/releases/
    key_exchange:
      status: needs-info
      since_version: null
      algorithm: null
      note: "inherits from: openssl 3.3.7-r2 (stock library predates built-in ML-KEM), OpenSSH 9.9_p2-r1 (sntrup761 + X25519 preferred upstream). Stock TLS and SSH have different defaults, so the OS-wide status depends on the connection."
      sources:
        - url: https://pkgs.alpinelinux.org/package/v3.21/main/x86_64/openssl
          title: openssl - Alpine Linux packages
          published: null
          accessed: 2026-12-03
          quote: Version 3.3.7-r2
        - url: https://pkgs.alpinelinux.org/package/v3.21/main/x86_64/openssh
          title: openssh - Alpine Linux packages
          published: null
          accessed: 2026-12-03
          quote: Version 9.9_p2-r1
        - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
          title: SSL_CTX_set1_curves - OpenSSL Documentation
          published: null
          accessed: 2026-12-03
          quote: Support for ML-KEM was added in OpenSSL 3.5.
        - url: https://www.openssh.org/pq.html
          title: "OpenSSH: Post-Quantum Cryptography"
          published: null
          accessed: 2026-12-03
          quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
    signatures:
      status: unknown
      since_version: null
      algorithm: null
      note: Default TLS certificate authentication for this OS release was not established.
      sources: []
    summary: The x86_64 main repository pairs OpenSSL 3.3.7-r2 with OpenSSH 9.9_p2-r1.
    scopes:
      - id: tls
        label: Packaged OpenSSL TLS
        operation: tls
        plane: data
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.3.7-r2 and the built-in TLS groups.
        roles:
          - client
          - server
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
        claims:
          - role: client
            capability: key_exchange
            status: not-pq
            note: Packaged OpenSSL 3.3.7-r2 predates built-in ML-KEM. This applies to applications that select the stock TLS provider.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
              - key-exchange-3
          - role: server
            capability: key_exchange
            status: not-pq
            note: Packaged OpenSSL 3.3.7-r2 predates built-in ML-KEM. This applies to applications that select the stock TLS provider.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
              - key-exchange-3
        dependency_review:
          key_exchange: partial
          signatures: unreviewed
        requirements:
          - id: requirement-1
            role: client
            capability: key_exchange
            group: openssl
            target: tool/openssl
            version_constraint: OpenSSL 3.5 or later for built-in ML-KEM
            applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.3.7-r2 and the built-in TLS groups.
            feature: Built-in TLS ML-KEM
            source_refs:
              - key-exchange-1
              - key-exchange-3
            selection: selected
            evaluation:
              status: blocked
              note: Packaged OpenSSL 3.3.7-r2 predates built-in ML-KEM. Use a compatible TLS build when this group is required.
              bound_version: 3.3.7-r2
              source_refs:
                - key-exchange-1
                - key-exchange-3
      - id: openssh-client
        label: Packaged OpenSSH client transport
        operation: ssh
        plane: data
        applies_when: The packaged OpenSSH 9.9_p2 client using its default KexAlgorithms with a compatible peer.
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
            note: OpenSSH defaults to a hybrid key exchange from 9.0. The cataloged client package is on a qualifying release.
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
            applies_when: The packaged OpenSSH 9.9_p2 client using its default KexAlgorithms with a compatible peer.
            feature: Packaged SSH client transport
            source_refs:
              - key-exchange-2
              - ssh-default
            selection: selected
            evaluation:
              status: unresolved
              note: The package provides the SSH client implementation for this scope.
    headline_scope: tls
    scope_sources:
      - url: https://pkgs.alpinelinux.org/package/v3.21/main/x86_64/openssl
        title: openssl - Alpine Linux packages
        published: null
        accessed: 2026-12-03
        quote: Version 3.3.7-r2
        id: key-exchange-1
      - url: https://pkgs.alpinelinux.org/package/v3.21/main/x86_64/openssh
        title: openssh - Alpine Linux packages
        published: null
        accessed: 2026-12-03
        quote: Version 9.9_p2-r1
        id: key-exchange-2
      - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
        title: SSL_CTX_set1_curves - OpenSSL Documentation
        published: null
        accessed: 2026-12-03
        quote: Support for ML-KEM was added in OpenSSL 3.5.
        id: key-exchange-3
      - url: https://www.openssh.org/pq.html
        title: "OpenSSH: Post-Quantum Cryptography"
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
  - version: "3.22"
    released: 2025-05-30
    source: https://alpinelinux.org/releases/
    key_exchange:
      status: pq-default
      since_version: "3.22"
      algorithm: X25519MLKEM768
      note: "inherits from: openssl 3.5.10-r0 (library default inferred from package and upstream policy), OpenSSH 10.0_p1-r11 (ML-KEM + X25519 preferred upstream)."
      sources:
        - url: https://pkgs.alpinelinux.org/package/v3.22/main/x86_64/openssl
          title: openssl - Alpine Linux packages
          published: null
          accessed: 2026-12-03
          quote: Version 3.5.10-r0
        - url: https://pkgs.alpinelinux.org/package/v3.22/main/x86_64/openssh
          title: openssh - Alpine Linux packages
          published: null
          accessed: 2026-12-03
          quote: Version 10.0_p1-r11
        - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
          title: SSL_CTX_set1_curves - OpenSSL Documentation
          published: null
          accessed: 2026-12-03
          quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
        - url: https://www.openssh.org/pq.html
          title: "OpenSSH: Post-Quantum Cryptography"
          published: null
          accessed: 2026-12-03
          quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
    signatures:
      status: pq-opt-in
      since_version: null
      algorithm: ML-DSA
      note: "inherits from: openssl >= 3.5; TLS authentication needs a compatible certificate and policy."
      sources:
        - url: https://pkgs.alpinelinux.org/package/v3.22/main/x86_64/openssl
          title: openssl - Alpine Linux packages
          published: null
          accessed: 2026-12-03
          quote: Version 3.5.10-r0
        - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
          title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
          published: null
          accessed: 2026-12-03
          quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    summary: The x86_64 main repository pairs OpenSSL 3.5.10-r0 with OpenSSH 10.0_p1-r11.
    scopes:
      - id: tls
        label: Packaged OpenSSL TLS
        operation: tls
        plane: data
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.5.10-r0 and the built-in TLS groups.
        roles:
          - client
          - server
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
          - signatures-1
          - signatures-2
        claims:
          - role: client
            capability: key_exchange
            status: pq-default
            note: The packaged OpenSSL default group list supplies a hybrid TLS key share on the client path.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
              - key-exchange-3
          - role: server
            capability: key_exchange
            status: needs-info
            note: The package supplies the hybrid group. Server selection depends on the application and peer.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
              - key-exchange-3
        dependency_review:
          key_exchange: partial
          signatures: unreviewed
        requirements:
          - id: requirement-1
            role: client
            capability: key_exchange
            group: openssl
            target: tool/openssl
            version_constraint: OpenSSL 3.5 or later for built-in ML-KEM
            applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.5.10-r0 and the built-in TLS groups.
            feature: Packaged TLS group implementation
            source_refs:
              - key-exchange-1
              - key-exchange-3
            selection: selected
            evaluation:
              status: unresolved
              note: The named release packages a qualifying OpenSSL version. Check the consuming application’s effective configuration.
      - id: openssh-client
        label: Packaged OpenSSH client transport
        operation: ssh
        plane: data
        applies_when: The packaged OpenSSH 10.0_p1 client using its default KexAlgorithms with a compatible peer.
        roles:
          - client
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
          - signatures-1
          - signatures-2
          - ssh-default
        claims:
          - role: client
            capability: key_exchange
            status: pq-default
            note: OpenSSH defaults to a hybrid key exchange from 9.0. The cataloged client package is on a qualifying release.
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
            applies_when: The packaged OpenSSH 10.0_p1 client using its default KexAlgorithms with a compatible peer.
            feature: Packaged SSH client transport
            source_refs:
              - key-exchange-2
              - ssh-default
            selection: selected
            evaluation:
              status: unresolved
              note: The package provides the SSH client implementation for this scope.
    headline_scope: tls
    scope_sources:
      - url: https://pkgs.alpinelinux.org/package/v3.22/main/x86_64/openssl
        title: openssl - Alpine Linux packages
        published: null
        accessed: 2026-12-03
        quote: Version 3.5.10-r0
        id: key-exchange-1
      - url: https://pkgs.alpinelinux.org/package/v3.22/main/x86_64/openssh
        title: openssh - Alpine Linux packages
        published: null
        accessed: 2026-12-03
        quote: Version 10.0_p1-r11
        id: key-exchange-2
      - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
        title: SSL_CTX_set1_curves - OpenSSL Documentation
        published: null
        accessed: 2026-12-03
        quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
        id: key-exchange-3
      - url: https://www.openssh.org/pq.html
        title: "OpenSSH: Post-Quantum Cryptography"
        published: null
        accessed: 2026-12-03
        quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
        id: key-exchange-4
      - url: https://pkgs.alpinelinux.org/package/v3.22/main/x86_64/openssl
        title: openssl - Alpine Linux packages
        published: null
        accessed: 2026-12-03
        quote: Version 3.5.10-r0
        id: signatures-1
      - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
        title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
        published: null
        accessed: 2026-12-03
        quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
        id: signatures-2
      - id: ssh-default
        url: https://www.openssh.org/pq.html
        title: OpenSSH post-quantum cryptography
        quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
        published: null
        accessed: 2026-12-03
  - version: "3.23"
    released: 2025-12-03
    source: https://alpinelinux.org/releases/
    key_exchange:
      status: pq-default
      since_version: "3.22"
      algorithm: X25519MLKEM768
      note: "inherits from: openssl 3.5.10-r0 (library default inferred from package and upstream policy), OpenSSH 10.2_p1-r1 (ML-KEM + X25519 preferred upstream)."
      sources:
        - url: https://pkgs.alpinelinux.org/package/v3.23/main/x86_64/openssl
          title: openssl - Alpine Linux packages
          published: null
          accessed: 2026-12-03
          quote: Version 3.5.10-r0
        - url: https://pkgs.alpinelinux.org/package/v3.23/main/x86_64/openssh
          title: openssh - Alpine Linux packages
          published: null
          accessed: 2026-12-03
          quote: Version 10.2_p1-r1
        - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
          title: SSL_CTX_set1_curves - OpenSSL Documentation
          published: null
          accessed: 2026-12-03
          quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
        - url: https://www.openssh.org/pq.html
          title: "OpenSSH: Post-Quantum Cryptography"
          published: null
          accessed: 2026-12-03
          quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
    signatures:
      status: pq-opt-in
      since_version: null
      algorithm: ML-DSA
      note: "inherits from: openssl >= 3.5; TLS authentication needs a compatible certificate and policy."
      sources:
        - url: https://pkgs.alpinelinux.org/package/v3.23/main/x86_64/openssl
          title: openssl - Alpine Linux packages
          published: null
          accessed: 2026-12-03
          quote: Version 3.5.10-r0
        - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
          title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
          published: null
          accessed: 2026-12-03
          quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    summary: The x86_64 main repository pairs OpenSSL 3.5.10-r0 with OpenSSH 10.2_p1-r1.
    scopes:
      - id: tls
        label: Packaged OpenSSL TLS
        operation: tls
        plane: data
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.5.10-r0 and the built-in TLS groups.
        roles:
          - client
          - server
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
          - signatures-1
          - signatures-2
        claims:
          - role: client
            capability: key_exchange
            status: pq-default
            note: The packaged OpenSSL default group list supplies a hybrid TLS key share on the client path.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
              - key-exchange-3
          - role: server
            capability: key_exchange
            status: needs-info
            note: The package supplies the hybrid group. Server selection depends on the application and peer.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
              - key-exchange-3
        dependency_review:
          key_exchange: partial
          signatures: unreviewed
        requirements:
          - id: requirement-1
            role: client
            capability: key_exchange
            group: openssl
            target: tool/openssl
            version_constraint: OpenSSL 3.5 or later for built-in ML-KEM
            applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.5.10-r0 and the built-in TLS groups.
            feature: Packaged TLS group implementation
            source_refs:
              - key-exchange-1
              - key-exchange-3
            selection: selected
            evaluation:
              status: unresolved
              note: The named release packages a qualifying OpenSSL version. Check the consuming application’s effective configuration.
      - id: openssh-client
        label: Packaged OpenSSH client transport
        operation: ssh
        plane: data
        applies_when: The packaged OpenSSH 10.2_p1 client using its default KexAlgorithms with a compatible peer.
        roles:
          - client
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
          - signatures-1
          - signatures-2
          - ssh-default
        claims:
          - role: client
            capability: key_exchange
            status: pq-default
            note: OpenSSH defaults to a hybrid key exchange from 9.0. The cataloged client package is on a qualifying release.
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
            applies_when: The packaged OpenSSH 10.2_p1 client using its default KexAlgorithms with a compatible peer.
            feature: Packaged SSH client transport
            source_refs:
              - key-exchange-2
              - ssh-default
            selection: selected
            evaluation:
              status: unresolved
              note: The package provides the SSH client implementation for this scope.
    headline_scope: tls
    scope_sources:
      - url: https://pkgs.alpinelinux.org/package/v3.23/main/x86_64/openssl
        title: openssl - Alpine Linux packages
        published: null
        accessed: 2026-12-03
        quote: Version 3.5.10-r0
        id: key-exchange-1
      - url: https://pkgs.alpinelinux.org/package/v3.23/main/x86_64/openssh
        title: openssh - Alpine Linux packages
        published: null
        accessed: 2026-12-03
        quote: Version 10.2_p1-r1
        id: key-exchange-2
      - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
        title: SSL_CTX_set1_curves - OpenSSL Documentation
        published: null
        accessed: 2026-12-03
        quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
        id: key-exchange-3
      - url: https://www.openssh.org/pq.html
        title: "OpenSSH: Post-Quantum Cryptography"
        published: null
        accessed: 2026-12-03
        quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
        id: key-exchange-4
      - url: https://pkgs.alpinelinux.org/package/v3.23/main/x86_64/openssl
        title: openssl - Alpine Linux packages
        published: null
        accessed: 2026-12-03
        quote: Version 3.5.10-r0
        id: signatures-1
      - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
        title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
        published: null
        accessed: 2026-12-03
        quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
        id: signatures-2
      - id: ssh-default
        url: https://www.openssh.org/pq.html
        title: OpenSSH post-quantum cryptography
        quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
        published: null
        accessed: 2026-12-03
  - version: "3.24"
    released: 2026-06-09
    source: https://alpinelinux.org/releases/
    key_exchange:
      status: pq-default
      since_version: "3.22"
      algorithm: X25519MLKEM768
      note: "inherits from: openssl 3.5.10-r0 (library default inferred from package and upstream policy), OpenSSH 10.3_p1-r2 (ML-KEM + X25519 preferred upstream)."
      sources:
        - url: https://pkgs.alpinelinux.org/package/v3.24/main/x86_64/openssl
          title: openssl - Alpine Linux packages
          published: null
          accessed: 2026-12-03
          quote: Version 3.5.10-r0
        - url: https://pkgs.alpinelinux.org/package/v3.24/main/x86_64/openssh
          title: openssh - Alpine Linux packages
          published: null
          accessed: 2026-12-03
          quote: Version 10.3_p1-r2
        - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
          title: SSL_CTX_set1_curves - OpenSSL Documentation
          published: null
          accessed: 2026-12-03
          quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
        - url: https://www.openssh.org/pq.html
          title: "OpenSSH: Post-Quantum Cryptography"
          published: null
          accessed: 2026-12-03
          quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
    signatures:
      status: pq-opt-in
      since_version: null
      algorithm: ML-DSA
      note: "inherits from: openssl >= 3.5; TLS authentication needs a compatible certificate and policy."
      sources:
        - url: https://pkgs.alpinelinux.org/package/v3.24/main/x86_64/openssl
          title: openssl - Alpine Linux packages
          published: null
          accessed: 2026-12-03
          quote: Version 3.5.10-r0
        - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
          title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
          published: null
          accessed: 2026-12-03
          quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    summary: The x86_64 main repository pairs OpenSSL 3.5.10-r0 with OpenSSH 10.3_p1-r2.
    scopes:
      - id: tls
        label: Packaged OpenSSL TLS
        operation: tls
        plane: data
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.5.10-r0 and the built-in TLS groups.
        roles:
          - client
          - server
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
          - signatures-1
          - signatures-2
        claims:
          - role: client
            capability: key_exchange
            status: pq-default
            note: The packaged OpenSSL default group list supplies a hybrid TLS key share on the client path.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
              - key-exchange-3
          - role: server
            capability: key_exchange
            status: needs-info
            note: The package supplies the hybrid group. Server selection depends on the application and peer.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
              - key-exchange-3
        dependency_review:
          key_exchange: partial
          signatures: unreviewed
        requirements:
          - id: requirement-1
            role: client
            capability: key_exchange
            group: openssl
            target: tool/openssl
            version_constraint: OpenSSL 3.5 or later for built-in ML-KEM
            applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.5.10-r0 and the built-in TLS groups.
            feature: Packaged TLS group implementation
            source_refs:
              - key-exchange-1
              - key-exchange-3
            selection: selected
            evaluation:
              status: unresolved
              note: The named release packages a qualifying OpenSSL version. Check the consuming application’s effective configuration.
      - id: openssh-client
        label: Packaged OpenSSH client transport
        operation: ssh
        plane: data
        applies_when: The packaged OpenSSH 10.3_p1 client using its default KexAlgorithms with a compatible peer.
        roles:
          - client
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
          - signatures-1
          - signatures-2
          - ssh-default
        claims:
          - role: client
            capability: key_exchange
            status: pq-default
            note: OpenSSH defaults to a hybrid key exchange from 9.0. The cataloged client package is on a qualifying release.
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
            applies_when: The packaged OpenSSH 10.3_p1 client using its default KexAlgorithms with a compatible peer.
            feature: Packaged SSH client transport
            source_refs:
              - key-exchange-2
              - ssh-default
            selection: selected
            evaluation:
              status: unresolved
              note: The package provides the SSH client implementation for this scope.
    headline_scope: tls
    scope_sources:
      - url: https://pkgs.alpinelinux.org/package/v3.24/main/x86_64/openssl
        title: openssl - Alpine Linux packages
        published: null
        accessed: 2026-12-03
        quote: Version 3.5.10-r0
        id: key-exchange-1
      - url: https://pkgs.alpinelinux.org/package/v3.24/main/x86_64/openssh
        title: openssh - Alpine Linux packages
        published: null
        accessed: 2026-12-03
        quote: Version 10.3_p1-r2
        id: key-exchange-2
      - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
        title: SSL_CTX_set1_curves - OpenSSL Documentation
        published: null
        accessed: 2026-12-03
        quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
        id: key-exchange-3
      - url: https://www.openssh.org/pq.html
        title: "OpenSSH: Post-Quantum Cryptography"
        published: null
        accessed: 2026-12-03
        quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
        id: key-exchange-4
      - url: https://pkgs.alpinelinux.org/package/v3.24/main/x86_64/openssl
        title: openssl - Alpine Linux packages
        published: null
        accessed: 2026-12-03
        quote: Version 3.5.10-r0
        id: signatures-1
      - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
        title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
        published: null
        accessed: 2026-12-03
        quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
        id: signatures-2
      - id: ssh-default
        url: https://www.openssh.org/pq.html
        title: OpenSSH post-quantum cryptography
        quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
        published: null
        accessed: 2026-12-03
---

Alpine 3.22+ packages OpenSSL 3.5 and OpenSSH 10.0+ with upstream hybrid key-exchange defaults. Compatible peers are required. Application settings can override them. ML-DSA TLS authentication needs certificates and setup.
