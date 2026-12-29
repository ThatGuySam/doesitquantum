---
id: debian
name: Debian
kind: os
ecosystem: os
vendor: Debian
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: pq-default
  since_version: "13"
  algorithm: X25519MLKEM768
  note: "inherits from: openssl 3.5.9-1~deb13u1 (library default inferred from package and upstream policy), OpenSSH 1:10.0p1-7+deb13u4 (ML-KEM + X25519 preferred upstream)."
  sources:
    - url: https://packages.debian.org/trixie/openssl
      title: Debian -- Details of package openssl in trixie
      published: null
      accessed: 2026-12-09
      quote: "Package: openssl (3.5.10-1~deb13u1)"
    - url: https://packages.debian.org/trixie/openssh-client
      title: Debian -- Details of package openssh-client in trixie
      published: null
      accessed: 2026-12-09
      quote: "Package: openssh-client (1:10.0p1-7+deb13u4)"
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
  requires: [setting]
  since_version: null
  algorithm: ML-DSA
  note: "inherits from: openssl >= 3.5; TLS authentication needs a compatible certificate and policy."
  sources:
    - url: https://packages.debian.org/trixie/openssl
      title: Debian -- Details of package openssl in trixie
      published: null
      accessed: 2026-12-09
      quote: "Package: openssl (3.5.10-1~deb13u1)"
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
summary: Debian 13 ships OpenSSL 3.5 and OpenSSH 10.0 with upstream hybrid TLS and SSH key-exchange defaults for compatible peers. Check each application's library and overrides. ML-DSA TLS authentication needs certificates and setup.
last_verified: 2026-12-09
confidence: primary
headline_scope: tls
scope_sources:
  - url: https://packages.debian.org/trixie/openssl
    title: Debian -- Details of package openssl in trixie
    published: null
    accessed: 2026-12-09
    quote: "Package: openssl (3.5.10-1~deb13u1)"
    id: key-exchange-1
  - url: https://packages.debian.org/trixie/openssh-client
    title: Debian -- Details of package openssh-client in trixie
    published: null
    accessed: 2026-12-09
    quote: "Package: openssh-client (1:10.0p1-7+deb13u4)"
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
  - url: https://packages.debian.org/trixie/openssl
    title: Debian -- Details of package openssl in trixie
    published: null
    accessed: 2026-12-09
    quote: "Package: openssl (3.5.10-1~deb13u1)"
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
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.5.9 and the built-in TLS groups.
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
schema_version: 3
description: Debian is a community-developed operating system distributed with free software.
description_source: https://www.debian.org/intro/about
latest_known_version: "13.8"
latest_known_version_source: https://www.debian.org/releases/
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases:
  - os/debian-11
  - os/debian-12
  - os/debian-13
versions:
  - version: "11"
    released: null
    source: https://www.debian.org/releases/
    key_exchange:
      status: not-pq
      since_version: null
      algorithm: null
      note: "inherits from: openssl 1.1.1w-0+deb11u8 (stock library predates built-in ML-KEM), OpenSSH 1:8.4p1-5+deb11u7 (experimental NTRU Prime + X25519 upstream from 8.0)."
      sources:
        - url: https://packages.debian.org/bullseye/openssl
          title: Debian -- Details of package openssl in bullseye
          published: null
          accessed: 2026-12-03
          quote: "Package: openssl (1.1.1w-0+deb11u8)"
        - url: https://packages.debian.org/bullseye/openssh-client
          title: Debian -- Details of package openssh-client in bullseye
          published: null
          accessed: 2026-12-03
          quote: "Package: openssh-client (1:8.4p1-5+deb11u7)"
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
    summary: The release package index pairs OpenSSL 1.1.1w-0+deb11u8 with OpenSSH 1:8.4p1-5+deb11u7.
    scopes:
      - id: tls
        label: Packaged OpenSSL TLS
        operation: tls
        plane: data
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 1.1.1w and the built-in TLS groups.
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
            note: Packaged OpenSSL 1.1.1w predates built-in ML-KEM. This applies to applications that select the stock TLS provider.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
              - key-exchange-3
          - role: server
            capability: key_exchange
            status: not-pq
            note: Packaged OpenSSL 1.1.1w predates built-in ML-KEM. This applies to applications that select the stock TLS provider.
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
            applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 1.1.1w and the built-in TLS groups.
            feature: Built-in TLS ML-KEM
            source_refs:
              - key-exchange-1
              - key-exchange-3
            selection: selected
            evaluation:
              status: blocked
              note: Packaged OpenSSL 1.1.1w predates built-in ML-KEM. Use a compatible TLS build when this group is required.
              bound_version: 1.1.1w
              source_refs:
                - key-exchange-1
                - key-exchange-3
      - id: openssh-client
        label: Packaged OpenSSH client transport
        operation: ssh
        plane: data
        applies_when: The packaged OpenSSH 8.4p1 client. The OpenSSL TLS finding is a separate path.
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
      - url: https://packages.debian.org/bullseye/openssl
        title: Debian -- Details of package openssl in bullseye
        published: null
        accessed: 2026-12-03
        quote: "Package: openssl (1.1.1w-0+deb11u8)"
        id: key-exchange-1
      - url: https://packages.debian.org/bullseye/openssh-client
        title: Debian -- Details of package openssh-client in bullseye
        published: null
        accessed: 2026-12-03
        quote: "Package: openssh-client (1:8.4p1-5+deb11u7)"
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
  - version: "12"
    released: null
    source: https://www.debian.org/releases/
    key_exchange:
      status: needs-info
      since_version: null
      algorithm: null
      note: "inherits from: openssl 3.0.22-1~deb12u2 (stock library predates built-in ML-KEM), OpenSSH 1:9.2p1-2+deb12u10 (sntrup761 + X25519 preferred upstream). Stock TLS and SSH have different defaults, so the OS-wide status depends on the connection."
      sources:
        - url: https://packages.debian.org/bookworm/openssl
          title: Debian -- Details of package openssl in bookworm
          published: null
          accessed: 2026-12-03
          quote: "Package: openssl (3.0.22-1~deb12u2 and others)"
        - url: https://packages.debian.org/bookworm/openssh-client
          title: Debian -- Details of package openssh-client in bookworm
          published: null
          accessed: 2026-12-03
          quote: "Package: openssh-client (1:9.2p1-2+deb12u10)"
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
    summary: The release package index pairs OpenSSL 3.0.22-1~deb12u2 with OpenSSH 1:9.2p1-2+deb12u10.
    scopes:
      - id: tls
        label: Packaged OpenSSL TLS
        operation: tls
        plane: data
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.0.22 and the built-in TLS groups.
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
            note: Packaged OpenSSL 3.0.22 predates built-in ML-KEM. This applies to applications that select the stock TLS provider.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
              - key-exchange-3
          - role: server
            capability: key_exchange
            status: not-pq
            note: Packaged OpenSSL 3.0.22 predates built-in ML-KEM. This applies to applications that select the stock TLS provider.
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
            applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.0.22 and the built-in TLS groups.
            feature: Built-in TLS ML-KEM
            source_refs:
              - key-exchange-1
              - key-exchange-3
            selection: selected
            evaluation:
              status: blocked
              note: Packaged OpenSSL 3.0.22 predates built-in ML-KEM. Use a compatible TLS build when this group is required.
              bound_version: 3.0.22
              source_refs:
                - key-exchange-1
                - key-exchange-3
      - id: openssh-client
        label: Packaged OpenSSH client transport
        operation: ssh
        plane: data
        applies_when: The packaged OpenSSH 9.2p1 client using its default KexAlgorithms with a compatible peer.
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
            applies_when: The packaged OpenSSH 9.2p1 client using its default KexAlgorithms with a compatible peer.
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
      - url: https://packages.debian.org/bookworm/openssl
        title: Debian -- Details of package openssl in bookworm
        published: null
        accessed: 2026-12-03
        quote: "Package: openssl (3.0.22-1~deb12u2 and others)"
        id: key-exchange-1
      - url: https://packages.debian.org/bookworm/openssh-client
        title: Debian -- Details of package openssh-client in bookworm
        published: null
        accessed: 2026-12-03
        quote: "Package: openssh-client (1:9.2p1-2+deb12u10)"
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
  - version: "13"
    released: 2025-08-09
    source: https://www.debian.org/releases/
    key_exchange:
      status: pq-default
      since_version: "13"
      algorithm: X25519MLKEM768
      note: "inherits from: openssl 3.5.9-1~deb13u1 (library default inferred from package and upstream policy), OpenSSH 1:10.0p1-7+deb13u4 (ML-KEM + X25519 preferred upstream)."
      sources:
        - url: https://packages.debian.org/trixie/openssl
          title: Debian -- Details of package openssl in trixie
          published: null
          accessed: 2026-12-03
          quote: "Package: openssl (3.5.9-1~deb13u1)"
        - url: https://packages.debian.org/trixie/openssh-client
          title: Debian -- Details of package openssh-client in trixie
          published: null
          accessed: 2026-12-03
          quote: "Package: openssh-client (1:10.0p1-7+deb13u4)"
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
        - url: https://packages.debian.org/trixie/openssl
          title: Debian -- Details of package openssl in trixie
          published: null
          accessed: 2026-12-03
          quote: "Package: openssl (3.5.9-1~deb13u1)"
        - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
          title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
          published: null
          accessed: 2026-12-03
          quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    summary: The release package index pairs OpenSSL 3.5.9-1~deb13u1 with OpenSSH 1:10.0p1-7+deb13u4.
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
            applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.5.9 and the built-in TLS groups.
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
      - url: https://packages.debian.org/trixie/openssl
        title: Debian -- Details of package openssl in trixie
        published: null
        accessed: 2026-12-03
        quote: "Package: openssl (3.5.9-1~deb13u1)"
        id: key-exchange-1
      - url: https://packages.debian.org/trixie/openssh-client
        title: Debian -- Details of package openssh-client in trixie
        published: null
        accessed: 2026-12-03
        quote: "Package: openssh-client (1:10.0p1-7+deb13u4)"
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
      - url: https://packages.debian.org/trixie/openssl
        title: Debian -- Details of package openssl in trixie
        published: null
        accessed: 2026-12-03
        quote: "Package: openssl (3.5.9-1~deb13u1)"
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

Debian 13 ships OpenSSL 3.5 and OpenSSH 10.0 with upstream hybrid TLS and SSH key-exchange defaults for compatible peers. Check each application's library and overrides. ML-DSA TLS authentication needs certificates and setup.
