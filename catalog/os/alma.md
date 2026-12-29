---
id: alma
name: AlmaLinux
kind: os
ecosystem: os
vendor: AlmaLinux
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: pq-default
  since_version: "10.3"
  algorithm: X25519MLKEM768
  note: "inherits from: openssl 3.5.9 under the verified 10.3 DEFAULT policy; OpenSSH 9.9p1 is packaged alongside it."
  sources:
    - url: https://repo.almalinux.org/almalinux/10/BaseOS/x86_64/os/Packages/
      title: Index of /almalinux/10/BaseOS/x86_64/os/Packages/
      published: null
      accessed: 2026-12-03
      quote: openssl-3.5.9-1.el10_3.alma.1.x86_64.rpm
    - url: https://repo.almalinux.org/almalinux/10/BaseOS/x86_64/os/Packages/
      title: Index of /almalinux/10/BaseOS/x86_64/os/Packages/
      published: null
      accessed: 2026-12-03
      quote: openssh-9.9p1-34.el10_3.alma.1.x86_64.rpm
    - url: https://repo.almalinux.org/almalinux/10/BaseOS/x86_64/os/Packages/crypto-policies-20260811-1.git4dcd294.el10.alma.1.noarch.rpm
      title: AlmaLinux 10 crypto-policies RPM · shipped DEFAULT policy
      published: null
      accessed: 2026-12-03
      quote: group = MLKEM768-X25519 P256-MLKEM768
signatures:
  status: pq-opt-in
  requires: [setting]
  since_version: null
  algorithm: ML-DSA
  note: "inherits from: openssl >= 3.5; TLS authentication needs a compatible certificate and policy."
  sources:
    - url: https://repo.almalinux.org/almalinux/10/BaseOS/x86_64/os/Packages/
      title: Index of /almalinux/10/BaseOS/x86_64/os/Packages/
      published: null
      accessed: 2026-12-03
      quote: openssl-3.5.9-1.el10_3.alma.1.x86_64.rpm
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
summary: AlmaLinux 10.3 enables hybrid TLS key exchange through OpenSSL 3.5 under the DEFAULT policy, with compatible peers. ML-DSA authentication needs certificates and setup. Check each application's library and policy.
last_verified: 2026-12-09
confidence: primary
statement_hosts:
  - wiki.almalinux.org
statements:
  - url: https://wiki.almalinux.org/release-notes/10.1.html
    title: AlmaLinux 10.1 Release Notes
    published: 2025-11-24
    accessed: 2026-12-03
    quote: The system-wide cryptographic policies enable post-quantum cryptography (PQC) algorithms in all policies by default.
    publisher: AlmaLinux
    kind: release-notes
headline_scope: tls
scope_sources:
  - url: https://repo.almalinux.org/almalinux/10/BaseOS/x86_64/os/Packages/
    title: Index of /almalinux/10/BaseOS/x86_64/os/Packages/
    published: null
    accessed: 2026-12-03
    quote: openssl-3.5.9-1.el10_3.alma.1.x86_64.rpm
    id: key-exchange-1
  - url: https://repo.almalinux.org/almalinux/10/BaseOS/x86_64/os/Packages/
    title: Index of /almalinux/10/BaseOS/x86_64/os/Packages/
    published: null
    accessed: 2026-12-03
    quote: openssh-9.9p1-34.el10_3.alma.1.x86_64.rpm
    id: key-exchange-2
  - url: https://repo.almalinux.org/almalinux/10/BaseOS/x86_64/os/Packages/crypto-policies-20260811-1.git4dcd294.el10.alma.1.noarch.rpm
    title: AlmaLinux 10 crypto-policies RPM · shipped DEFAULT policy
    published: null
    accessed: 2026-12-03
    quote: group = MLKEM768-X25519 P256-MLKEM768
    id: key-exchange-3
  - url: https://repo.almalinux.org/almalinux/10/BaseOS/x86_64/os/Packages/
    title: Index of /almalinux/10/BaseOS/x86_64/os/Packages/
    published: null
    accessed: 2026-12-03
    quote: openssl-3.5.9-1.el10_3.alma.1.x86_64.rpm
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
    applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.5.9 and the built-in TLS groups.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - signatures-1
      - signatures-2
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: The documented distribution policy prefers hybrid TLS when the application uses this OpenSSL stack.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-3
      - role: server
        capability: key_exchange
        status: needs-info
        note: This package and policy supply hybrid groups. Verify the server application’s use of that policy and its selection rules.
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
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.5.9 and the built-in TLS groups.
        feature: TLS groups under the distribution policy
        source_refs:
          - key-exchange-1
          - key-exchange-3
        selection: selected
        evaluation:
          status: unresolved
          note: OpenSSL is packaged at the listed version. A particular application can override the distribution group policy.
  - id: openssh-client
    label: Packaged OpenSSH client transport
    operation: ssh
    plane: data
    applies_when: The packaged OpenSSH 9.9p1 client using its default KexAlgorithms with a compatible peer.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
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
        applies_when: The packaged OpenSSH 9.9p1 client using its default KexAlgorithms with a compatible peer.
        feature: Packaged SSH client transport
        source_refs:
          - key-exchange-2
          - ssh-default
        selection: selected
        evaluation:
          status: unresolved
          note: The package provides the SSH client implementation for this scope.
schema_version: 3
description: AlmaLinux is a community-maintained enterprise Linux distribution.
description_source: https://almalinux.org/
latest_known_version: "10.3"
latest_known_version_source: https://wiki.almalinux.org/release-notes/
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases:
  - os/alma-10
  - os/alma-8
  - os/alma-9
versions:
  - version: "8"
    released: null
    source: https://wiki.almalinux.org/release-notes/
    key_exchange:
      status: not-pq
      since_version: null
      algorithm: null
      note: "inherits from: openssl 1.1.1k (stock library predates built-in ML-KEM), OpenSSH 8.0p1 (distribution crypto policy applies; SSH preference unverified)."
      sources:
        - url: https://repo.almalinux.org/almalinux/8/BaseOS/x86_64/os/Packages/
          title: Index of /almalinux/8/BaseOS/x86_64/os/Packages/
          published: null
          accessed: 2026-12-03
          quote: openssl-1.1.1k-19.el8_10.x86_64.rpm
        - url: https://repo.almalinux.org/almalinux/8/BaseOS/x86_64/os/Packages/
          title: Index of /almalinux/8/BaseOS/x86_64/os/Packages/
          published: null
          accessed: 2026-12-03
          quote: openssh-8.0p1-35.el8_10.x86_64.rpm
        - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
          title: SSL_CTX_set1_curves - OpenSSL Documentation
          published: null
          accessed: 2026-12-03
          quote: Support for ML-KEM was added in OpenSSL 3.5.
    signatures:
      status: unknown
      since_version: null
      algorithm: null
      note: Default TLS certificate authentication for this OS release was not established.
      sources: []
    summary: The BaseOS x86_64 index pairs OpenSSL 1.1.1k with OpenSSH 8.0p1.
    scopes:
      - id: tls
        label: Packaged OpenSSL TLS
        operation: tls
        plane: data
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 1.1.1k and the built-in TLS groups.
        roles:
          - client
          - server
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
        claims:
          - role: client
            capability: key_exchange
            status: not-pq
            note: Packaged OpenSSL 1.1.1k predates built-in ML-KEM. This applies to applications that select the stock TLS provider.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
              - key-exchange-3
          - role: server
            capability: key_exchange
            status: not-pq
            note: Packaged OpenSSL 1.1.1k predates built-in ML-KEM. This applies to applications that select the stock TLS provider.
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
            applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 1.1.1k and the built-in TLS groups.
            feature: Built-in TLS ML-KEM
            source_refs:
              - key-exchange-1
              - key-exchange-3
            selection: selected
            evaluation:
              status: blocked
              note: Packaged OpenSSL 1.1.1k predates built-in ML-KEM. Use a compatible TLS build when this group is required.
              bound_version: 1.1.1k
              source_refs:
                - key-exchange-1
                - key-exchange-3
      - id: openssh-client
        label: Packaged OpenSSH client transport
        operation: ssh
        plane: data
        applies_when: The packaged OpenSSH 8.0p1 client. The OpenSSL TLS finding is a separate path.
        roles:
          - client
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
        claims:
          - role: client
            capability: key_exchange
            status: needs-info
            note: The package predates upstream default PQ SSH. Verify the exact package configuration and backports.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-2
        dependency_review:
          key_exchange: unreviewed
          signatures: unreviewed
        requirements: []
    headline_scope: tls
    scope_sources:
      - url: https://repo.almalinux.org/almalinux/8/BaseOS/x86_64/os/Packages/
        title: Index of /almalinux/8/BaseOS/x86_64/os/Packages/
        published: null
        accessed: 2026-12-03
        quote: openssl-1.1.1k-19.el8_10.x86_64.rpm
        id: key-exchange-1
      - url: https://repo.almalinux.org/almalinux/8/BaseOS/x86_64/os/Packages/
        title: Index of /almalinux/8/BaseOS/x86_64/os/Packages/
        published: null
        accessed: 2026-12-03
        quote: openssh-8.0p1-35.el8_10.x86_64.rpm
        id: key-exchange-2
      - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
        title: SSL_CTX_set1_curves - OpenSSL Documentation
        published: null
        accessed: 2026-12-03
        quote: Support for ML-KEM was added in OpenSSL 3.5.
        id: key-exchange-3
  - version: "9"
    released: null
    source: https://wiki.almalinux.org/release-notes/
    key_exchange:
      status: pq-opt-in
      since_version: "9.7"
      algorithm: X25519MLKEM768
      note: "inherits from: openssl 3.5.9 (enable the PQ subpolicy), OpenSSH 9.9p1 (distribution crypto policy applies; SSH preference unverified)."
      sources:
        - url: https://repo.almalinux.org/almalinux/9/BaseOS/x86_64/os/Packages/
          title: Index of /almalinux/9/BaseOS/x86_64/os/Packages/
          published: null
          accessed: 2026-12-03
          quote: openssl-3.5.9-1.el9_9.x86_64.rpm
        - url: https://repo.almalinux.org/almalinux/9/BaseOS/x86_64/os/Packages/
          title: Index of /almalinux/9/BaseOS/x86_64/os/Packages/
          published: null
          accessed: 2026-12-03
          quote: openssh-9.9p1-17.el9_9.alma.1.x86_64.rpm
        - url: https://wiki.almalinux.org/release-notes/9.7
          title: 9.7 | AlmaLinux Wiki
          published: null
          accessed: 2026-12-03
          quote: introduce the PQ subpolicy to enable post-quantum cryptography
    signatures:
      status: pq-opt-in
      since_version: null
      algorithm: ML-DSA
      note: "inherits from: openssl >= 3.5; TLS authentication needs a compatible certificate and policy."
      sources:
        - url: https://repo.almalinux.org/almalinux/9/BaseOS/x86_64/os/Packages/
          title: Index of /almalinux/9/BaseOS/x86_64/os/Packages/
          published: null
          accessed: 2026-12-03
          quote: openssl-3.5.9-1.el9_9.x86_64.rpm
        - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
          title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
          published: null
          accessed: 2026-12-03
          quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    summary: The BaseOS x86_64 index pairs OpenSSL 3.5.9 with OpenSSH 9.9p1.
    scopes:
      - id: tls
        label: Packaged OpenSSL TLS
        operation: tls
        plane: data
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.5.9 and the built-in TLS groups.
        roles:
          - client
          - server
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - signatures-1
          - signatures-2
        claims:
          - role: client
            capability: key_exchange
            status: pq-opt-in
            note: Enable the documented post-quantum crypto policy on the qualifying release, then check the application and its peer.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
              - key-exchange-3
          - role: server
            capability: key_exchange
            status: pq-opt-in
            note: Enable the documented post-quantum crypto policy on the qualifying release, then check the application and its peer.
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
            applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.5.9 and the built-in TLS groups.
            feature: TLS groups under the distribution PQ policy
            source_refs:
              - key-exchange-1
              - key-exchange-3
            selection: selected
            evaluation:
              status: unresolved
              note: The package supplies the implementation. Effective distribution and application policies still vary.
      - id: openssh-client
        label: Packaged OpenSSH client transport
        operation: ssh
        plane: data
        applies_when: The packaged OpenSSH 9.9p1 client using its default KexAlgorithms with a compatible peer.
        roles:
          - client
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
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
            applies_when: The packaged OpenSSH 9.9p1 client using its default KexAlgorithms with a compatible peer.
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
      - url: https://repo.almalinux.org/almalinux/9/BaseOS/x86_64/os/Packages/
        title: Index of /almalinux/9/BaseOS/x86_64/os/Packages/
        published: null
        accessed: 2026-12-03
        quote: openssl-3.5.9-1.el9_9.x86_64.rpm
        id: key-exchange-1
      - url: https://repo.almalinux.org/almalinux/9/BaseOS/x86_64/os/Packages/
        title: Index of /almalinux/9/BaseOS/x86_64/os/Packages/
        published: null
        accessed: 2026-12-03
        quote: openssh-9.9p1-17.el9_9.alma.1.x86_64.rpm
        id: key-exchange-2
      - url: https://wiki.almalinux.org/release-notes/9.7
        title: 9.7 | AlmaLinux Wiki
        published: null
        accessed: 2026-12-03
        quote: introduce the PQ subpolicy to enable post-quantum cryptography
        id: key-exchange-3
      - url: https://repo.almalinux.org/almalinux/9/BaseOS/x86_64/os/Packages/
        title: Index of /almalinux/9/BaseOS/x86_64/os/Packages/
        published: null
        accessed: 2026-12-03
        quote: openssl-3.5.9-1.el9_9.x86_64.rpm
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
    statements:
      - url: https://wiki.almalinux.org/release-notes/9.7
        title: AlmaLinux 9.7 Release Notes
        published: 2025-11-17
        accessed: 2026-12-03
        quote: The system-wide cryptographic policies introduce the PQ subpolicy to enable post-quantum cryptography (PQC) algorithms and contain many improvements to support PQC in applications.
        publisher: AlmaLinux
        kind: release-notes
    statement_hosts:
      - wiki.almalinux.org
  - version: "10.3"
    released: null
    source: https://wiki.almalinux.org/release-notes/
    key_exchange:
      status: pq-default
      since_version: null
      algorithm: X25519MLKEM768
      note: "inherits from: openssl 3.5.9 under the verified 10.3 DEFAULT policy; OpenSSH 9.9p1 is packaged alongside it."
      sources:
        - url: https://repo.almalinux.org/almalinux/10/BaseOS/x86_64/os/Packages/
          title: Index of /almalinux/10/BaseOS/x86_64/os/Packages/
          published: null
          accessed: 2026-12-03
          quote: openssl-3.5.9-1.el10_3.alma.1.x86_64.rpm
        - url: https://repo.almalinux.org/almalinux/10/BaseOS/x86_64/os/Packages/
          title: Index of /almalinux/10/BaseOS/x86_64/os/Packages/
          published: null
          accessed: 2026-12-03
          quote: openssh-9.9p1-34.el10_3.alma.1.x86_64.rpm
        - url: https://repo.almalinux.org/almalinux/10/BaseOS/x86_64/os/Packages/crypto-policies-20260811-1.git4dcd294.el10.alma.1.noarch.rpm
          title: AlmaLinux 10 crypto-policies RPM · shipped DEFAULT policy
          published: null
          accessed: 2026-12-03
          quote: group = MLKEM768-X25519 P256-MLKEM768
    signatures:
      status: pq-opt-in
      since_version: null
      algorithm: ML-DSA
      note: "inherits from: openssl >= 3.5; TLS authentication needs a compatible certificate and policy."
      sources:
        - url: https://repo.almalinux.org/almalinux/10/BaseOS/x86_64/os/Packages/
          title: Index of /almalinux/10/BaseOS/x86_64/os/Packages/
          published: null
          accessed: 2026-12-03
          quote: openssl-3.5.9-1.el10_3.alma.1.x86_64.rpm
        - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
          title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
          published: null
          accessed: 2026-12-03
          quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    summary: The BaseOS x86_64 index pairs OpenSSL 3.5.9 with OpenSSH 9.9p1.
    scopes:
      - id: tls
        label: Packaged OpenSSL TLS
        operation: tls
        plane: data
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.5.9 and the built-in TLS groups.
        roles:
          - client
          - server
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - signatures-1
          - signatures-2
        claims:
          - role: client
            capability: key_exchange
            status: pq-default
            note: The documented distribution policy prefers hybrid TLS when the application uses this OpenSSL stack.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
              - key-exchange-3
          - role: server
            capability: key_exchange
            status: needs-info
            note: This package and policy supply hybrid groups. Verify the server application’s use of that policy and its selection rules.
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
            applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.5.9 and the built-in TLS groups.
            feature: TLS groups under the distribution policy
            source_refs:
              - key-exchange-1
              - key-exchange-3
            selection: selected
            evaluation:
              status: unresolved
              note: OpenSSL is packaged at the listed version. A particular application can override the distribution group policy.
      - id: openssh-client
        label: Packaged OpenSSH client transport
        operation: ssh
        plane: data
        applies_when: The packaged OpenSSH 9.9p1 client using its default KexAlgorithms with a compatible peer.
        roles:
          - client
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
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
            applies_when: The packaged OpenSSH 9.9p1 client using its default KexAlgorithms with a compatible peer.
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
      - url: https://repo.almalinux.org/almalinux/10/BaseOS/x86_64/os/Packages/
        title: Index of /almalinux/10/BaseOS/x86_64/os/Packages/
        published: null
        accessed: 2026-12-03
        quote: openssl-3.5.9-1.el10_3.alma.1.x86_64.rpm
        id: key-exchange-1
      - url: https://repo.almalinux.org/almalinux/10/BaseOS/x86_64/os/Packages/
        title: Index of /almalinux/10/BaseOS/x86_64/os/Packages/
        published: null
        accessed: 2026-12-03
        quote: openssh-9.9p1-34.el10_3.alma.1.x86_64.rpm
        id: key-exchange-2
      - url: https://repo.almalinux.org/almalinux/10/BaseOS/x86_64/os/Packages/crypto-policies-20260811-1.git4dcd294.el10.alma.1.noarch.rpm
        title: AlmaLinux 10 crypto-policies RPM · shipped DEFAULT policy
        published: null
        accessed: 2026-12-03
        quote: group = MLKEM768-X25519 P256-MLKEM768
        id: key-exchange-3
      - url: https://repo.almalinux.org/almalinux/10/BaseOS/x86_64/os/Packages/
        title: Index of /almalinux/10/BaseOS/x86_64/os/Packages/
        published: null
        accessed: 2026-12-03
        quote: openssl-3.5.9-1.el10_3.alma.1.x86_64.rpm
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
    statements:
      - url: https://wiki.almalinux.org/release-notes/10.1.html
        title: AlmaLinux 10.1 Release Notes
        published: 2025-11-24
        accessed: 2026-12-03
        quote: The system-wide cryptographic policies enable post-quantum cryptography (PQC) algorithms in all policies by default.
        publisher: AlmaLinux
        kind: release-notes
    statement_hosts:
      - wiki.almalinux.org
---

AlmaLinux 10.3 enables hybrid TLS key exchange through OpenSSL 3.5 under the DEFAULT policy, with compatible peers. ML-DSA authentication needs certificates and setup. Check each application's library and policy.

## Official statements

- [AlmaLinux 10.1 Release Notes](<https://wiki.almalinux.org/release-notes/10.1.html>) · 2025-11-24
