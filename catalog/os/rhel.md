---
id: rhel
name: Red Hat Enterprise Linux
kind: os
ecosystem: os
vendor: Red Hat
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: pq-default
  since_version: "10.1"
  algorithm: X25519MLKEM768
  note: "inherits from: openssl 3.5.9 (10.0 opt-in, 10.1 prefers hybrid), OpenSSH 9.9p1 (hybrid ML-KEM default from 10.1)."
  sources:
    - url: https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi10/10/x86_64/baseos/os/repodata/580237643a07fcfa21973bbbddacdf315d512e43668e0a9ed58cd5087336bdca-primary.xml.gz
      title: Red Hat UBI 10 BaseOS package metadata
      published: null
      accessed: 2026-12-03
      quote: openssl-3.5.9-1.el10_3.x86_64.rpm
    - url: https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi10/10/x86_64/baseos/os/repodata/580237643a07fcfa21973bbbddacdf315d512e43668e0a9ed58cd5087336bdca-primary.xml.gz
      title: Red Hat UBI 10 BaseOS package metadata
      published: null
      accessed: 2026-12-03
      quote: openssh-9.9p1-34.el10_3.x86_64.rpm
    - url: https://access.redhat.com/security/pqc/rhel
      title: Red Hat Enterprise Linux - Post-Quantum Cryptography | Red Hat Customer Portal
      published: null
      accessed: 2026-12-03
      quote: TLS 1.3 and OpenSSH KEX are quantum-safe by default in RHEL 10.1
signatures:
  requires:
    - private-pki
  status: pq-opt-in
  since_version: "10.1"
  algorithm: ML-DSA
  note: TLS authentication requires a compatible private certificate; Red Hat separately began hybrid RPM signing.
  sources:
    - url: https://access.redhat.com/security/pqc/rhel
      title: Red Hat Enterprise Linux - Post-Quantum Cryptography | Red Hat Customer Portal
      published: null
      accessed: 2026-12-03
      quote: Private CAs or self-signed certs can be created with ML-DSA and used
    - url: https://www.redhat.com/en/blog/whats-new-post-quantum-cryptography-rhel-101
      title: What’s new in post-quantum cryptography in RHEL 10.1
      published: 2026-02-04
      accessed: 2026-12-03
      quote: has started signing its RPM packages with this key
summary: Red Hat’s public UBI BaseOS index pairs OpenSSL 3.5.9 with OpenSSH 9.9p1.
last_verified: 2026-12-09
confidence: primary
statement_hosts:
  - access.redhat.com
  - www.redhat.com
statements:
  - url: https://www.redhat.com/en/blog/whats-new-post-quantum-cryptography-rhel-101
    title: What’s new in post-quantum cryptography in RHEL 10.1
    published: 2026-02-04
    accessed: 2026-12-03
    quote: This means TLS and SSH connections from and to RHEL 10.1 or later will automatically use post-quantum key exchange where available.
    publisher: Red Hat
    kind: announcement
  - url: https://www.redhat.com/en/blog/post-quantum-cryptography-red-hat-enterprise-linux-10
    title: Post-quantum cryptography in Red Hat Enterprise Linux 10
    published: 2025-05-20
    accessed: 2026-12-03
    quote: In RHEL 10.0, ML-KEM is available for Transport Layer Security (TLS) connections in OpenSSL, GnuTLS and NSS, and for SSH connections in OpenSSH.
    publisher: Red Hat
    kind: documentation
  - url: https://access.redhat.com/security/pqc/rhel
    title: Red Hat Enterprise Linux - Post-Quantum Cryptography - Red Hat Customer Portal
    publisher: Red Hat
    published: null
    accessed: 2026-12-03
    kind: documentation
    quote: Base core networks like TLS 1.3 and OpenSSH KEX are quantum-safe by default in RHEL 10.1 via hybrid ML-KEM key encapsulation.
headline_scope: tls
scope_sources:
  - url: https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi10/10/x86_64/baseos/os/repodata/580237643a07fcfa21973bbbddacdf315d512e43668e0a9ed58cd5087336bdca-primary.xml.gz
    title: Red Hat UBI 10 BaseOS package metadata
    published: null
    accessed: 2026-12-03
    quote: openssl-3.5.9-1.el10_3.x86_64.rpm
    id: key-exchange-1
  - url: https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi10/10/x86_64/baseos/os/repodata/580237643a07fcfa21973bbbddacdf315d512e43668e0a9ed58cd5087336bdca-primary.xml.gz
    title: Red Hat UBI 10 BaseOS package metadata
    published: null
    accessed: 2026-12-03
    quote: openssh-9.9p1-34.el10_3.x86_64.rpm
    id: key-exchange-2
  - url: https://access.redhat.com/security/pqc/rhel
    title: Red Hat Enterprise Linux - Post-Quantum Cryptography | Red Hat Customer Portal
    published: null
    accessed: 2026-12-03
    quote: TLS 1.3 and OpenSSH KEX are quantum-safe by default in RHEL 10.1
    id: key-exchange-3
  - url: https://access.redhat.com/security/pqc/rhel
    title: Red Hat Enterprise Linux - Post-Quantum Cryptography | Red Hat Customer Portal
    published: null
    accessed: 2026-12-03
    quote: Private CAs or self-signed certs can be created with ML-DSA and used
    id: signatures-1
  - url: https://www.redhat.com/en/blog/whats-new-post-quantum-cryptography-rhel-101
    title: What’s new in post-quantum cryptography in RHEL 10.1
    published: 2026-02-04
    accessed: 2026-12-03
    quote: has started signing its RPM packages with this key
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
        status: pq-default
        note: The documented distribution policy prefers hybrid TLS when the application uses this OpenSSL stack.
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
description: Red Hat Enterprise Linux is a Linux distribution for enterprise workloads.
description_source: https://www.redhat.com/en/technologies/linux-platforms/enterprise-linux
latest_known_version: "10.3"
latest_known_version_source: https://access.redhat.com/articles/3078
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases:
  - os/rhel-10
  - os/rhel-8
  - os/rhel-9
versions:
  - version: "8"
    released: null
    source: https://access.redhat.com/articles/3078
    key_exchange:
      status: not-pq
      since_version: null
      algorithm: null
      note: "inherits from: openssl 1.1.1k (stock library predates built-in ML-KEM), OpenSSH 8.0p1 (distribution crypto policy applies; SSH preference unverified)."
      sources:
        - url: https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi8/8/x86_64/baseos/os/repodata/5594fb7e08fb4371fa1aa4fea584df37a49b25557a144e4d1d036a44f23adb06-primary.xml.gz
          title: Red Hat UBI 8 BaseOS package metadata
          published: null
          accessed: 2026-12-03
          quote: openssl-1.1.1k-19.el8_10.x86_64.rpm
        - url: https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi8/8/x86_64/baseos/os/repodata/5594fb7e08fb4371fa1aa4fea584df37a49b25557a144e4d1d036a44f23adb06-primary.xml.gz
          title: Red Hat UBI 8 BaseOS package metadata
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
    summary: Red Hat’s public UBI BaseOS index pairs OpenSSL 1.1.1k with OpenSSH 8.0p1.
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
      - url: https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi8/8/x86_64/baseos/os/repodata/5594fb7e08fb4371fa1aa4fea584df37a49b25557a144e4d1d036a44f23adb06-primary.xml.gz
        title: Red Hat UBI 8 BaseOS package metadata
        published: null
        accessed: 2026-12-03
        quote: openssl-1.1.1k-19.el8_10.x86_64.rpm
        id: key-exchange-1
      - url: https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi8/8/x86_64/baseos/os/repodata/5594fb7e08fb4371fa1aa4fea584df37a49b25557a144e4d1d036a44f23adb06-primary.xml.gz
        title: Red Hat UBI 8 BaseOS package metadata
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
    source: https://access.redhat.com/articles/3078
    key_exchange:
      status: pq-opt-in
      since_version: "9.7"
      algorithm: X25519MLKEM768
      note: "inherits from: openssl 3.5.9 (enable the PQ subpolicy), OpenSSH 9.9p1 (distribution crypto policy applies; SSH preference unverified)."
      sources:
        - url: https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi9/9/x86_64/baseos/os/repodata/896aecb05a4c78c1c865e9d3509aaef01574c1dffa63579a275dfc725679baf0-primary.xml.gz
          title: Red Hat UBI 9 BaseOS package metadata
          published: null
          accessed: 2026-12-03
          quote: openssl-3.5.9-1.el9_9.x86_64.rpm
        - url: https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi9/9/x86_64/baseos/os/repodata/896aecb05a4c78c1c865e9d3509aaef01574c1dffa63579a275dfc725679baf0-primary.xml.gz
          title: Red Hat UBI 9 BaseOS package metadata
          published: null
          accessed: 2026-12-03
          quote: openssh-9.9p1-17.el9_9.x86_64.rpm
        - url: https://access.redhat.com/security/pqc/rhel
          title: Red Hat Enterprise Linux - Post-Quantum Cryptography | Red Hat Customer Portal
          published: null
          accessed: 2026-12-03
          quote: RHEL 9.7+ supports opt-in configuration
    signatures:
      status: pq-opt-in
      since_version: null
      algorithm: ML-DSA
      note: "inherits from: openssl >= 3.5; TLS authentication needs a compatible certificate and policy."
      sources:
        - url: https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi9/9/x86_64/baseos/os/repodata/896aecb05a4c78c1c865e9d3509aaef01574c1dffa63579a275dfc725679baf0-primary.xml.gz
          title: Red Hat UBI 9 BaseOS package metadata
          published: null
          accessed: 2026-12-03
          quote: openssl-3.5.9-1.el9_9.x86_64.rpm
        - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
          title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
          published: null
          accessed: 2026-12-03
          quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    summary: Red Hat’s public UBI BaseOS index pairs OpenSSL 3.5.9 with OpenSSH 9.9p1.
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
      - url: https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi9/9/x86_64/baseos/os/repodata/896aecb05a4c78c1c865e9d3509aaef01574c1dffa63579a275dfc725679baf0-primary.xml.gz
        title: Red Hat UBI 9 BaseOS package metadata
        published: null
        accessed: 2026-12-03
        quote: openssl-3.5.9-1.el9_9.x86_64.rpm
        id: key-exchange-1
      - url: https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi9/9/x86_64/baseos/os/repodata/896aecb05a4c78c1c865e9d3509aaef01574c1dffa63579a275dfc725679baf0-primary.xml.gz
        title: Red Hat UBI 9 BaseOS package metadata
        published: null
        accessed: 2026-12-03
        quote: openssh-9.9p1-17.el9_9.x86_64.rpm
        id: key-exchange-2
      - url: https://access.redhat.com/security/pqc/rhel
        title: Red Hat Enterprise Linux - Post-Quantum Cryptography | Red Hat Customer Portal
        published: null
        accessed: 2026-12-03
        quote: RHEL 9.7+ supports opt-in configuration
        id: key-exchange-3
      - url: https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi9/9/x86_64/baseos/os/repodata/896aecb05a4c78c1c865e9d3509aaef01574c1dffa63579a275dfc725679baf0-primary.xml.gz
        title: Red Hat UBI 9 BaseOS package metadata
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
      - url: https://access.redhat.com/security/pqc/rhel
        title: Red Hat Enterprise Linux - Post-Quantum Cryptography - Red Hat Customer Portal
        publisher: Red Hat
        published: null
        accessed: 2026-12-03
        kind: documentation
        quote: RHEL 9.7+ supports opt-in configuration using the system-wide cryptographic policy command DEFAULT:PQ.
    statement_hosts:
      - access.redhat.com
  - version: "10"
    released: null
    source: https://access.redhat.com/articles/3078
    key_exchange:
      status: pq-default
      since_version: "10.1"
      algorithm: X25519MLKEM768
      note: "inherits from: openssl 3.5.9 (10.0 opt-in, 10.1 prefers hybrid), OpenSSH 9.9p1 (hybrid ML-KEM default from 10.1)."
      sources:
        - url: https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi10/10/x86_64/baseos/os/repodata/580237643a07fcfa21973bbbddacdf315d512e43668e0a9ed58cd5087336bdca-primary.xml.gz
          title: Red Hat UBI 10 BaseOS package metadata
          published: null
          accessed: 2026-12-03
          quote: openssl-3.5.9-1.el10_3.x86_64.rpm
        - url: https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi10/10/x86_64/baseos/os/repodata/580237643a07fcfa21973bbbddacdf315d512e43668e0a9ed58cd5087336bdca-primary.xml.gz
          title: Red Hat UBI 10 BaseOS package metadata
          published: null
          accessed: 2026-12-03
          quote: openssh-9.9p1-34.el10_3.x86_64.rpm
        - url: https://access.redhat.com/security/pqc/rhel
          title: Red Hat Enterprise Linux - Post-Quantum Cryptography | Red Hat Customer Portal
          published: null
          accessed: 2026-12-03
          quote: TLS 1.3 and OpenSSH KEX are quantum-safe by default in RHEL 10.1
    signatures:
      status: pq-opt-in
      since_version: "10.1"
      algorithm: ML-DSA
      note: TLS authentication requires a compatible private certificate; Red Hat separately began hybrid RPM signing.
      sources:
        - url: https://access.redhat.com/security/pqc/rhel
          title: Red Hat Enterprise Linux - Post-Quantum Cryptography | Red Hat Customer Portal
          published: null
          accessed: 2026-12-03
          quote: Private CAs or self-signed certs can be created with ML-DSA and used
        - url: https://www.redhat.com/en/blog/whats-new-post-quantum-cryptography-rhel-101
          title: What’s new in post-quantum cryptography in RHEL 10.1
          published: 2026-02-04
          accessed: 2026-12-03
          quote: has started signing its RPM packages with this key
    summary: Red Hat’s public UBI BaseOS index pairs OpenSSL 3.5.9 with OpenSSH 9.9p1.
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
            status: pq-default
            note: The documented distribution policy prefers hybrid TLS when the application uses this OpenSSL stack.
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
      - url: https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi10/10/x86_64/baseos/os/repodata/580237643a07fcfa21973bbbddacdf315d512e43668e0a9ed58cd5087336bdca-primary.xml.gz
        title: Red Hat UBI 10 BaseOS package metadata
        published: null
        accessed: 2026-12-03
        quote: openssl-3.5.9-1.el10_3.x86_64.rpm
        id: key-exchange-1
      - url: https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi10/10/x86_64/baseos/os/repodata/580237643a07fcfa21973bbbddacdf315d512e43668e0a9ed58cd5087336bdca-primary.xml.gz
        title: Red Hat UBI 10 BaseOS package metadata
        published: null
        accessed: 2026-12-03
        quote: openssh-9.9p1-34.el10_3.x86_64.rpm
        id: key-exchange-2
      - url: https://access.redhat.com/security/pqc/rhel
        title: Red Hat Enterprise Linux - Post-Quantum Cryptography | Red Hat Customer Portal
        published: null
        accessed: 2026-12-03
        quote: TLS 1.3 and OpenSSH KEX are quantum-safe by default in RHEL 10.1
        id: key-exchange-3
      - url: https://access.redhat.com/security/pqc/rhel
        title: Red Hat Enterprise Linux - Post-Quantum Cryptography | Red Hat Customer Portal
        published: null
        accessed: 2026-12-03
        quote: Private CAs or self-signed certs can be created with ML-DSA and used
        id: signatures-1
      - url: https://www.redhat.com/en/blog/whats-new-post-quantum-cryptography-rhel-101
        title: What’s new in post-quantum cryptography in RHEL 10.1
        published: 2026-02-04
        accessed: 2026-12-03
        quote: has started signing its RPM packages with this key
        id: signatures-2
      - id: ssh-default
        url: https://www.openssh.org/pq.html
        title: OpenSSH post-quantum cryptography
        quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
        published: null
        accessed: 2026-12-03
    statements:
      - url: https://www.redhat.com/en/blog/whats-new-post-quantum-cryptography-rhel-101
        title: What’s new in post-quantum cryptography in RHEL 10.1
        published: 2026-02-04
        accessed: 2026-12-03
        quote: This means TLS and SSH connections from and to RHEL 10.1 or later will automatically use post-quantum key exchange where available.
        publisher: Red Hat
        kind: announcement
      - url: https://www.redhat.com/en/blog/post-quantum-cryptography-red-hat-enterprise-linux-10
        title: Post-quantum cryptography in Red Hat Enterprise Linux 10
        published: 2025-05-20
        accessed: 2026-12-03
        quote: In RHEL 10.0, ML-KEM is available for Transport Layer Security (TLS) connections in OpenSSL, GnuTLS and NSS, and for SSH connections in OpenSSH.
        publisher: Red Hat
        kind: documentation
      - url: https://access.redhat.com/security/pqc/rhel
        title: Red Hat Enterprise Linux - Post-Quantum Cryptography - Red Hat Customer Portal
        publisher: Red Hat
        published: null
        accessed: 2026-12-03
        kind: documentation
        quote: Base core networks like TLS 1.3 and OpenSSH KEX are quantum-safe by default in RHEL 10.1 via hybrid ML-KEM key encapsulation.
    statement_hosts:
      - access.redhat.com
      - www.redhat.com
---

Red Hat’s public UBI BaseOS index pairs OpenSSL 3.5.9 with OpenSSH 9.9p1.

## Official statements

- [What’s new in post-quantum cryptography in RHEL 10.1](<https://www.redhat.com/en/blog/whats-new-post-quantum-cryptography-rhel-101>) · 2026-02-04
- [Post-quantum cryptography in Red Hat Enterprise Linux 10](<https://www.redhat.com/en/blog/post-quantum-cryptography-red-hat-enterprise-linux-10>) · 2025-05-20
- [Red Hat Enterprise Linux - Post-Quantum Cryptography - Red Hat Customer Portal](<https://access.redhat.com/security/pqc/rhel>) · read 2026-12-03
