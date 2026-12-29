---
id: ubuntu
name: Ubuntu
kind: os
ecosystem: os
vendor: Canonical
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: pq-default
  since_version: "25.10"
  algorithm: X25519MLKEM768
  note: "inherits from: openssl 4.0.3-1ubuntu1 (library default inferred from package and upstream policy), OpenSSH 1:10.5p1-1ubuntu2 (ML-KEM + X25519 preferred upstream)."
  sources:
    - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/stonking&pocket=Release&ws.size=1
      title: Launchpad · openssl 4.0.3-1ubuntu1 in stonking
      published: null
      accessed: 2026-12-03
      quote: openssl 4.0.3-1ubuntu1 in stonking
    - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/stonking&pocket=Release&ws.size=1
      title: Launchpad · openssh 1:10.5p1-1ubuntu2 in stonking
      published: null
      accessed: 2026-12-03
      quote: openssh 1:10.5p1-1ubuntu2 in stonking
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
    - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/questing&pocket=Release&ws.size=1
      title: Launchpad · openssl 3.5.3-1ubuntu2 in questing
      published: null
      accessed: 2026-12-03
      quote: openssl 3.5.3-1ubuntu2 in questing
    - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/questing&pocket=Release&ws.size=1
      title: Launchpad · openssh 1:10.0p1-5ubuntu5 in questing
      published: null
      accessed: 2026-12-03
      quote: openssh 1:10.0p1-5ubuntu5 in questing
    - url: https://ubuntu.com/blog/ubuntu-25-10-security-updates
      title: What’s new in security for Ubuntu 25.10? | Ubuntu
      published: null
      accessed: 2026-12-03
      quote: The default TLS configuration prefers hybrid post-quantum KEM groups
signatures:
  status: pq-opt-in
  requires: [setting]
  since_version: null
  algorithm: ML-DSA
  note: "inherits from: openssl >= 3.5; TLS authentication needs a compatible certificate and policy."
  sources:
    - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/stonking&pocket=Release&ws.size=1
      title: Launchpad · openssl 4.0.3-1ubuntu1 in stonking
      published: null
      accessed: 2026-12-03
      quote: openssl 4.0.3-1ubuntu1 in stonking
    - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
      title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
      published: null
      accessed: 2026-12-03
      quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-4.0.3/doc/man3/SSL_CONF_cmd.pod"
      title: "OpenSSL 4.0.3 Certificate configuration"
      published: null
      accessed: "2026-12-28"
      quote: "B<Certificate>\n\nAttempts to use the file B<value> as the certificate for the appropriate\ncontext."
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-4.0.3/ssl/t1_lib.c"
      title: "OpenSSL 4.0.3 TLS signature selection"
      published: null
      accessed: "2026-12-28"
      quote: "Choose an appropriate signature algorithm based on available certificates"
summary: The release pocket pairs OpenSSL 4.0.3-1ubuntu1 with OpenSSH 1:10.5p1-1ubuntu2.
last_verified: 2026-12-09
confidence: primary
statement_hosts:
  - ubuntu.com
  - documentation.ubuntu.com
  - lists.ubuntu.com
statements:
  - url: https://lists.ubuntu.com/archives/ubuntu-announce/2026-October/000330.html
    title: Ubuntu 26.10 released
    published: 2026-10-15
    accessed: 2026-12-03
    quote: post-quantum-ready package signing
    publisher: Canonical
    kind: announcement
  - url: https://ubuntu.com/blog/ubuntu-26-10-security
    title: What’s new in security for Ubuntu 26.10?
    published: 2026-10-06
    accessed: 2026-12-03
    quote: Hybrid post-quantum key exchange remains the default.
    publisher: Canonical
    kind: announcement
  - url: https://documentation.ubuntu.com/release-notes/26.10/
    title: Ubuntu 26.10 release notes
    published: null
    accessed: 2026-12-03
    quote: Post-quantum cryptography support (ML-DSA, SLH-DSA, and FALCON key generation, signing, and verification).
    publisher: Canonical
    kind: release-notes
headline_scope: tls
scope_sources:
  - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/stonking&pocket=Release&ws.size=1
    title: Launchpad · openssl 4.0.3-1ubuntu1 in stonking
    published: null
    accessed: 2026-12-03
    quote: openssl 4.0.3-1ubuntu1 in stonking
    id: key-exchange-1
  - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/stonking&pocket=Release&ws.size=1
    title: Launchpad · openssh 1:10.5p1-1ubuntu2 in stonking
    published: null
    accessed: 2026-12-03
    quote: openssh 1:10.5p1-1ubuntu2 in stonking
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
  - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/stonking&pocket=Release&ws.size=1
    title: Launchpad · openssl 4.0.3-1ubuntu1 in stonking
    published: null
    accessed: 2026-12-03
    quote: openssl 4.0.3-1ubuntu1 in stonking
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
    applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 4.0.3 and the built-in TLS groups.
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
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 4.0.3 and the built-in TLS groups.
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
    applies_when: The packaged OpenSSH 10.5p1 client using its default KexAlgorithms with a compatible peer.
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
        applies_when: The packaged OpenSSH 10.5p1 client using its default KexAlgorithms with a compatible peer.
        feature: Packaged SSH client transport
        source_refs:
          - key-exchange-2
          - ssh-default
        selection: selected
        evaluation:
          status: unresolved
          note: The package provides the SSH client implementation for this scope.
schema_version: 3
description: Ubuntu is a Linux distribution for desktops, servers, and other systems.
description_source: https://ubuntu.com/desktop
latest_known_version: "26.10"
latest_known_version_source: https://releases.ubuntu.com/
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases:
  - os/ubuntu-20-04
  - os/ubuntu-22-04
  - os/ubuntu-24-04
  - os/ubuntu-25-10
  - os/ubuntu-26-04
  - os/ubuntu-26-10
versions:
  - version: "20.04"
    released: null
    source: https://wiki.ubuntu.com/Releases
    key_exchange:
      status: not-pq
      since_version: null
      algorithm: null
      note: "inherits from: openssl 1.1.1f-1ubuntu2 (stock library predates built-in ML-KEM), OpenSSH 1:8.2p1-4 (experimental NTRU Prime + X25519 upstream from 8.0)."
      sources:
        - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/focal&pocket=Release&ws.size=1
          title: Launchpad · openssl 1.1.1f-1ubuntu2 in focal
          published: null
          accessed: 2026-12-03
          quote: openssl 1.1.1f-1ubuntu2 in focal
        - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/focal&pocket=Release&ws.size=1
          title: Launchpad · openssh 1:8.2p1-4 in focal
          published: null
          accessed: 2026-12-03
          quote: openssh 1:8.2p1-4 in focal
        - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
          title: SSL_CTX_set1_curves - OpenSSL Documentation
          published: null
          accessed: 2026-12-03
          quote: Support for ML-KEM was added in OpenSSL 3.5.
        - url: https://www.openssh.org/txt/release-8.0
          title: www.openssh.org/txt/release-8.0
          published: null
          accessed: 2026-12-03
          quote: Add experimental quantum-computing resistant key exchange method
    signatures:
      status: unknown
      since_version: null
      algorithm: null
      note: Default TLS certificate authentication for this OS release was not established.
      sources: []
    summary: The release pocket pairs OpenSSL 1.1.1f-1ubuntu2 with OpenSSH 1:8.2p1-4.
    scopes:
      - id: tls
        label: Packaged OpenSSL TLS
        operation: tls
        plane: data
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 1.1.1f and the built-in TLS groups.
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
            note: Packaged OpenSSL 1.1.1f predates built-in ML-KEM. This applies to applications that select the stock TLS provider.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
              - key-exchange-3
          - role: server
            capability: key_exchange
            status: not-pq
            note: Packaged OpenSSL 1.1.1f predates built-in ML-KEM. This applies to applications that select the stock TLS provider.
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
            applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 1.1.1f and the built-in TLS groups.
            feature: Built-in TLS ML-KEM
            source_refs:
              - key-exchange-1
              - key-exchange-3
            selection: selected
            evaluation:
              status: blocked
              note: Packaged OpenSSL 1.1.1f predates built-in ML-KEM. Use a compatible TLS build when this group is required.
              bound_version: 1.1.1f
              source_refs:
                - key-exchange-1
                - key-exchange-3
      - id: openssh-client
        label: Packaged OpenSSH client transport
        operation: ssh
        plane: data
        applies_when: The packaged OpenSSH 8.2p1 client. The OpenSSL TLS finding is a separate path.
        roles:
          - client
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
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
      - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/focal&pocket=Release&ws.size=1
        title: Launchpad · openssl 1.1.1f-1ubuntu2 in focal
        published: null
        accessed: 2026-12-03
        quote: openssl 1.1.1f-1ubuntu2 in focal
        id: key-exchange-1
      - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/focal&pocket=Release&ws.size=1
        title: Launchpad · openssh 1:8.2p1-4 in focal
        published: null
        accessed: 2026-12-03
        quote: openssh 1:8.2p1-4 in focal
        id: key-exchange-2
      - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
        title: SSL_CTX_set1_curves - OpenSSL Documentation
        published: null
        accessed: 2026-12-03
        quote: Support for ML-KEM was added in OpenSSL 3.5.
        id: key-exchange-3
      - url: https://www.openssh.org/txt/release-8.0
        title: www.openssh.org/txt/release-8.0
        published: null
        accessed: 2026-12-03
        quote: Add experimental quantum-computing resistant key exchange method
        id: key-exchange-4
  - version: "22.04"
    released: null
    source: https://wiki.ubuntu.com/Releases
    key_exchange:
      status: not-pq
      since_version: null
      algorithm: null
      note: "inherits from: openssl 3.0.2-0ubuntu1 (stock library predates built-in ML-KEM), OpenSSH 1:8.9p1-3 (experimental NTRU Prime + X25519 upstream from 8.0)."
      sources:
        - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/jammy&pocket=Release&ws.size=1
          title: Launchpad · openssl 3.0.2-0ubuntu1 in jammy
          published: null
          accessed: 2026-12-03
          quote: openssl 3.0.2-0ubuntu1 in jammy
        - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/jammy&pocket=Release&ws.size=1
          title: Launchpad · openssh 1:8.9p1-3 in jammy
          published: null
          accessed: 2026-12-03
          quote: openssh 1:8.9p1-3 in jammy
        - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
          title: SSL_CTX_set1_curves - OpenSSL Documentation
          published: null
          accessed: 2026-12-03
          quote: Support for ML-KEM was added in OpenSSL 3.5.
        - url: https://www.openssh.org/txt/release-8.0
          title: www.openssh.org/txt/release-8.0
          published: null
          accessed: 2026-12-03
          quote: Add experimental quantum-computing resistant key exchange method
    signatures:
      status: unknown
      since_version: null
      algorithm: null
      note: Default TLS certificate authentication for this OS release was not established.
      sources: []
    summary: The release pocket pairs OpenSSL 3.0.2-0ubuntu1 with OpenSSH 1:8.9p1-3.
    scopes:
      - id: tls
        label: Packaged OpenSSL TLS
        operation: tls
        plane: data
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.0.2 and the built-in TLS groups.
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
            note: Packaged OpenSSL 3.0.2 predates built-in ML-KEM. This applies to applications that select the stock TLS provider.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
              - key-exchange-3
          - role: server
            capability: key_exchange
            status: not-pq
            note: Packaged OpenSSL 3.0.2 predates built-in ML-KEM. This applies to applications that select the stock TLS provider.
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
            applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.0.2 and the built-in TLS groups.
            feature: Built-in TLS ML-KEM
            source_refs:
              - key-exchange-1
              - key-exchange-3
            selection: selected
            evaluation:
              status: blocked
              note: Packaged OpenSSL 3.0.2 predates built-in ML-KEM. Use a compatible TLS build when this group is required.
              bound_version: 3.0.2
              source_refs:
                - key-exchange-1
                - key-exchange-3
      - id: openssh-client
        label: Packaged OpenSSH client transport
        operation: ssh
        plane: data
        applies_when: The packaged OpenSSH 8.9p1 client. The OpenSSL TLS finding is a separate path.
        roles:
          - client
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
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
      - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/jammy&pocket=Release&ws.size=1
        title: Launchpad · openssl 3.0.2-0ubuntu1 in jammy
        published: null
        accessed: 2026-12-03
        quote: openssl 3.0.2-0ubuntu1 in jammy
        id: key-exchange-1
      - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/jammy&pocket=Release&ws.size=1
        title: Launchpad · openssh 1:8.9p1-3 in jammy
        published: null
        accessed: 2026-12-03
        quote: openssh 1:8.9p1-3 in jammy
        id: key-exchange-2
      - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
        title: SSL_CTX_set1_curves - OpenSSL Documentation
        published: null
        accessed: 2026-12-03
        quote: Support for ML-KEM was added in OpenSSL 3.5.
        id: key-exchange-3
      - url: https://www.openssh.org/txt/release-8.0
        title: www.openssh.org/txt/release-8.0
        published: null
        accessed: 2026-12-03
        quote: Add experimental quantum-computing resistant key exchange method
        id: key-exchange-4
  - version: "24.04"
    released: null
    source: https://wiki.ubuntu.com/Releases
    key_exchange:
      status: needs-info
      since_version: null
      algorithm: null
      note: "inherits from: openssl 3.0.13-0ubuntu3 (stock library predates built-in ML-KEM), OpenSSH 1:9.6p1-3ubuntu13 (sntrup761 + X25519 preferred upstream). Stock TLS and SSH have different defaults, so the OS-wide status depends on the connection."
      sources:
        - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/noble&pocket=Release&ws.size=1
          title: Launchpad · openssl 3.0.13-0ubuntu3 in noble
          published: null
          accessed: 2026-12-03
          quote: openssl 3.0.13-0ubuntu3 in noble
        - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/noble&pocket=Release&ws.size=1
          title: Launchpad · openssh 1:9.6p1-3ubuntu13 in noble
          published: null
          accessed: 2026-12-03
          quote: openssh 1:9.6p1-3ubuntu13 in noble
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
    summary: The release pocket pairs OpenSSL 3.0.13-0ubuntu3 with OpenSSH 1:9.6p1-3ubuntu13.
    scopes:
      - id: tls
        label: Packaged OpenSSL TLS
        operation: tls
        plane: data
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.0.13 and the built-in TLS groups.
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
            note: Packaged OpenSSL 3.0.13 predates built-in ML-KEM. This applies to applications that select the stock TLS provider.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
              - key-exchange-3
          - role: server
            capability: key_exchange
            status: not-pq
            note: Packaged OpenSSL 3.0.13 predates built-in ML-KEM. This applies to applications that select the stock TLS provider.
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
            applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.0.13 and the built-in TLS groups.
            feature: Built-in TLS ML-KEM
            source_refs:
              - key-exchange-1
              - key-exchange-3
            selection: selected
            evaluation:
              status: blocked
              note: Packaged OpenSSL 3.0.13 predates built-in ML-KEM. Use a compatible TLS build when this group is required.
              bound_version: 3.0.13
              source_refs:
                - key-exchange-1
                - key-exchange-3
      - id: openssh-client
        label: Packaged OpenSSH client transport
        operation: ssh
        plane: data
        applies_when: The packaged OpenSSH 9.6p1 client using its default KexAlgorithms with a compatible peer.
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
            applies_when: The packaged OpenSSH 9.6p1 client using its default KexAlgorithms with a compatible peer.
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
      - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/noble&pocket=Release&ws.size=1
        title: Launchpad · openssl 3.0.13-0ubuntu3 in noble
        published: null
        accessed: 2026-12-03
        quote: openssl 3.0.13-0ubuntu3 in noble
        id: key-exchange-1
      - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/noble&pocket=Release&ws.size=1
        title: Launchpad · openssh 1:9.6p1-3ubuntu13 in noble
        published: null
        accessed: 2026-12-03
        quote: openssh 1:9.6p1-3ubuntu13 in noble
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
  - version: "25.10"
    released: null
    source: https://wiki.ubuntu.com/Releases
    key_exchange:
      status: pq-default
      since_version: "25.10"
      algorithm: X25519MLKEM768
      note: "inherits from: openssl 3.5.3-1ubuntu2 (Canonical documents the stock preference), OpenSSH 1:10.0p1-5ubuntu5 (ML-KEM + X25519 preferred upstream)."
      sources:
        - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/questing&pocket=Release&ws.size=1
          title: Launchpad · openssl 3.5.3-1ubuntu2 in questing
          published: null
          accessed: 2026-12-03
          quote: openssl 3.5.3-1ubuntu2 in questing
        - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/questing&pocket=Release&ws.size=1
          title: Launchpad · openssh 1:10.0p1-5ubuntu5 in questing
          published: null
          accessed: 2026-12-03
          quote: openssh 1:10.0p1-5ubuntu5 in questing
        - url: https://ubuntu.com/blog/ubuntu-25-10-security-updates
          title: What’s new in security for Ubuntu 25.10? | Ubuntu
          published: null
          accessed: 2026-12-03
          quote: The default TLS configuration prefers hybrid post-quantum KEM groups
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
        - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/questing&pocket=Release&ws.size=1
          title: Launchpad · openssl 3.5.3-1ubuntu2 in questing
          published: null
          accessed: 2026-12-03
          quote: openssl 3.5.3-1ubuntu2 in questing
        - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
          title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
          published: null
          accessed: 2026-12-03
          quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    summary: The release pocket pairs OpenSSL 3.5.3-1ubuntu2 with OpenSSH 1:10.0p1-5ubuntu5.
    scopes:
      - id: tls
        label: Packaged OpenSSL TLS
        operation: tls
        plane: data
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.5.3 and the built-in TLS groups.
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
            applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.5.3 and the built-in TLS groups.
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
        applies_when: The packaged OpenSSH 10.0p1 client using its default KexAlgorithms with a compatible peer.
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
            applies_when: The packaged OpenSSH 10.0p1 client using its default KexAlgorithms with a compatible peer.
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
      - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/questing&pocket=Release&ws.size=1
        title: Launchpad · openssl 3.5.3-1ubuntu2 in questing
        published: null
        accessed: 2026-12-03
        quote: openssl 3.5.3-1ubuntu2 in questing
        id: key-exchange-1
      - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/questing&pocket=Release&ws.size=1
        title: Launchpad · openssh 1:10.0p1-5ubuntu5 in questing
        published: null
        accessed: 2026-12-03
        quote: openssh 1:10.0p1-5ubuntu5 in questing
        id: key-exchange-2
      - url: https://ubuntu.com/blog/ubuntu-25-10-security-updates
        title: What’s new in security for Ubuntu 25.10? | Ubuntu
        published: null
        accessed: 2026-12-03
        quote: The default TLS configuration prefers hybrid post-quantum KEM groups
        id: key-exchange-3
      - url: https://www.openssh.org/pq.html
        title: "OpenSSH: Post-Quantum Cryptography"
        published: null
        accessed: 2026-12-03
        quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
        id: key-exchange-4
      - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/questing&pocket=Release&ws.size=1
        title: Launchpad · openssl 3.5.3-1ubuntu2 in questing
        published: null
        accessed: 2026-12-03
        quote: openssl 3.5.3-1ubuntu2 in questing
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
      - url: https://ubuntu.com/blog/ubuntu-25-10-security-updates
        title: What’s new in security for Ubuntu 25.10?
        published: 2025-10-21
        accessed: 2026-12-03
        quote: The default TLS configuration prefers hybrid post-quantum KEM groups, balancing future security with present-day compatibility.
        publisher: Canonical
        kind: announcement
    statement_hosts:
      - ubuntu.com
  - version: "26.04"
    released: null
    source: https://wiki.ubuntu.com/Releases
    key_exchange:
      status: pq-default
      since_version: "25.10"
      algorithm: X25519MLKEM768
      note: "inherits from: openssl 3.5.5-1ubuntu3 (library default inferred from package and upstream policy), OpenSSH 1:10.2p1-2ubuntu3 (ML-KEM + X25519 preferred upstream)."
      sources:
        - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/resolute&pocket=Release&ws.size=1
          title: Launchpad · openssl 3.5.5-1ubuntu3 in resolute
          published: null
          accessed: 2026-12-03
          quote: openssl 3.5.5-1ubuntu3 in resolute
        - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/resolute&pocket=Release&ws.size=1
          title: Launchpad · openssh 1:10.2p1-2ubuntu3 in resolute
          published: null
          accessed: 2026-12-03
          quote: openssh 1:10.2p1-2ubuntu3 in resolute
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
        - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/resolute&pocket=Release&ws.size=1
          title: Launchpad · openssl 3.5.5-1ubuntu3 in resolute
          published: null
          accessed: 2026-12-03
          quote: openssl 3.5.5-1ubuntu3 in resolute
        - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
          title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
          published: null
          accessed: 2026-12-03
          quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    summary: The release pocket pairs OpenSSL 3.5.5-1ubuntu3 with OpenSSH 1:10.2p1-2ubuntu3.
    scopes:
      - id: tls
        label: Packaged OpenSSL TLS
        operation: tls
        plane: data
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.5.5 and the built-in TLS groups.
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
            applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.5.5 and the built-in TLS groups.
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
        applies_when: The packaged OpenSSH 10.2p1 client using its default KexAlgorithms with a compatible peer.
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
            applies_when: The packaged OpenSSH 10.2p1 client using its default KexAlgorithms with a compatible peer.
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
      - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/resolute&pocket=Release&ws.size=1
        title: Launchpad · openssl 3.5.5-1ubuntu3 in resolute
        published: null
        accessed: 2026-12-03
        quote: openssl 3.5.5-1ubuntu3 in resolute
        id: key-exchange-1
      - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/resolute&pocket=Release&ws.size=1
        title: Launchpad · openssh 1:10.2p1-2ubuntu3 in resolute
        published: null
        accessed: 2026-12-03
        quote: openssh 1:10.2p1-2ubuntu3 in resolute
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
      - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/resolute&pocket=Release&ws.size=1
        title: Launchpad · openssl 3.5.5-1ubuntu3 in resolute
        published: null
        accessed: 2026-12-03
        quote: openssl 3.5.5-1ubuntu3 in resolute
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
      - url: https://ubuntu.com/blog/upgrade-your-desktop-ubuntu-26-04-lts
        title: "Upgrade your desktop: Ubuntu 26.04.1 LTS is now available"
        published: 2026-09-29
        accessed: 2026-12-03
        quote: "Cryptographic defaults in Ubuntu 26.04 LTS are post-quantum aware: hybrid post-quantum key exchange is enabled by default, and legacy cipher support has been fully retired."
        publisher: Canonical
        kind: announcement
      - url: https://ubuntu.com/blog/ubuntu-26-04-lts-security-updates
        title: What’s new in security for Ubuntu 26.04 LTS? | Ubuntu
        publisher: Canonical
        published: 2026-04-10
        accessed: 2026-12-03
        kind: announcement
        quote: Hybrid post-quantum key exchange (mlkem768x25519-sha256) available by default
      - url: https://documentation.ubuntu.com/release-notes/26.04/summary-for-lts-users/
        title: Ubuntu 26.04 LTS summary
        published: null
        accessed: 2026-12-03
        quote: Support for post-quantum cryptography (PQC) algorithms (ML-KEM, ML-DSA and SLH-DSA)
        publisher: Canonical
        kind: release-notes
    statement_hosts:
      - ubuntu.com
      - documentation.ubuntu.com
  - version: "26.10"
    released: null
    source: https://wiki.ubuntu.com/Releases
    key_exchange:
      status: pq-default
      since_version: "25.10"
      algorithm: X25519MLKEM768
      note: "inherits from: openssl 4.0.3-1ubuntu1 (library default inferred from package and upstream policy), OpenSSH 1:10.5p1-1ubuntu2 (ML-KEM + X25519 preferred upstream)."
      sources:
        - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/stonking&pocket=Release&ws.size=1
          title: Launchpad · openssl 4.0.3-1ubuntu1 in stonking
          published: null
          accessed: 2026-12-03
          quote: openssl 4.0.3-1ubuntu1 in stonking
        - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/stonking&pocket=Release&ws.size=1
          title: Launchpad · openssh 1:10.5p1-1ubuntu2 in stonking
          published: null
          accessed: 2026-12-03
          quote: openssh 1:10.5p1-1ubuntu2 in stonking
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
        - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/stonking&pocket=Release&ws.size=1
          title: Launchpad · openssl 4.0.3-1ubuntu1 in stonking
          published: null
          accessed: 2026-12-03
          quote: openssl 4.0.3-1ubuntu1 in stonking
        - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
          title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
          published: null
          accessed: 2026-12-03
          quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    summary: The release pocket pairs OpenSSL 4.0.3-1ubuntu1 with OpenSSH 1:10.5p1-1ubuntu2.
    scopes:
      - id: tls
        label: Packaged OpenSSL TLS
        operation: tls
        plane: data
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 4.0.3 and the built-in TLS groups.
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
            applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 4.0.3 and the built-in TLS groups.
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
        applies_when: The packaged OpenSSH 10.5p1 client using its default KexAlgorithms with a compatible peer.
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
            applies_when: The packaged OpenSSH 10.5p1 client using its default KexAlgorithms with a compatible peer.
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
      - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/stonking&pocket=Release&ws.size=1
        title: Launchpad · openssl 4.0.3-1ubuntu1 in stonking
        published: null
        accessed: 2026-12-03
        quote: openssl 4.0.3-1ubuntu1 in stonking
        id: key-exchange-1
      - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/stonking&pocket=Release&ws.size=1
        title: Launchpad · openssh 1:10.5p1-1ubuntu2 in stonking
        published: null
        accessed: 2026-12-03
        quote: openssh 1:10.5p1-1ubuntu2 in stonking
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
      - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/stonking&pocket=Release&ws.size=1
        title: Launchpad · openssl 4.0.3-1ubuntu1 in stonking
        published: null
        accessed: 2026-12-03
        quote: openssl 4.0.3-1ubuntu1 in stonking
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
      - url: https://lists.ubuntu.com/archives/ubuntu-announce/2026-October/000330.html
        title: Ubuntu 26.10 released
        published: 2026-10-15
        accessed: 2026-12-03
        quote: post-quantum-ready package signing
        publisher: Canonical
        kind: announcement
      - url: https://ubuntu.com/blog/ubuntu-26-10-security
        title: What’s new in security for Ubuntu 26.10?
        published: 2026-10-06
        accessed: 2026-12-03
        quote: Hybrid post-quantum key exchange remains the default.
        publisher: Canonical
        kind: announcement
      - url: https://documentation.ubuntu.com/release-notes/26.10/
        title: Ubuntu 26.10 release notes
        published: null
        accessed: 2026-12-03
        quote: Post-quantum cryptography support (ML-DSA, SLH-DSA, and FALCON key generation, signing, and verification).
        publisher: Canonical
        kind: release-notes
    statement_hosts:
      - ubuntu.com
      - documentation.ubuntu.com
      - lists.ubuntu.com
---

The release pocket pairs OpenSSL 4.0.3-1ubuntu1 with OpenSSH 1:10.5p1-1ubuntu2.

## Official statements

- [Ubuntu 26.10 released](<https://lists.ubuntu.com/archives/ubuntu-announce/2026-October/000330.html>) · 2026-10-15
- [What’s new in security for Ubuntu 26.10?](<https://ubuntu.com/blog/ubuntu-26-10-security>) · 2026-10-06
- [Ubuntu 26.10 release notes](<https://documentation.ubuntu.com/release-notes/26.10/>) · read 2026-12-03
