---
id: amazon-linux
name: Amazon Linux
kind: os
ecosystem: os
vendor: Amazon Web Services
parent: null
uses_public_key_crypto: indirect
key_exchange:
  requires:
    - setting
  status: pq-opt-in
  since_version: "2023.12"
  algorithm: X25519MLKEM768
  note: "inherits from: openssl 3.5.8 (apply the PQ subpolicy), OpenSSH 9.9p1 (check the SSH crypto policy separately)."
  sources:
    - url: https://docs.aws.amazon.com/linux/al2023/release-notes/all-packages-AL2023.12.html
      title: Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023
      published: null
      accessed: 2026-12-03
      quote: 3.5.8-1.amzn2023.0.3
    - url: https://docs.aws.amazon.com/linux/al2023/release-notes/all-packages-AL2023.12.html
      title: Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023
      published: null
      accessed: 2026-12-03
      quote: 9.9p1-10.amzn2023.0.2
    - url: https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html
      title: Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023
      published: null
      accessed: 2026-12-03
      quote: After applying the PQ subpolicy, hybrid post-quantum key exchange
    - url: https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html
      title: Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023
      published: null
      accessed: 2026-12-03
      quote: AL2023.12 or higher
signatures:
  status: pq-opt-in
  requires: [setting]
  since_version: "2023.12"
  algorithm: ML-DSA
  note: Enable the PQ policy and provision matching credentials.
  sources:
    - url: https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html
      title: Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023
      published: null
      accessed: 2026-12-03
      quote: post-quantum digital signatures using the Module-Lattice-Based Digital Signature Standard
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
summary: The 2023.12.20261021 package snapshot pairs OpenSSL 3.5.8 with OpenSSH 9.9p1.
last_verified: 2026-12-24
confidence: primary
statement_hosts:
  - docs.aws.amazon.com
statements:
  - url: "https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.20261219.html"
    title: "Amazon Linux 2023 version 2023.12.20261219 release notes"
    publisher: "Amazon Web Services"
    published: null
    accessed: "2026-12-24"
    kind: "release-notes"
    quote: "These are the release notes for Amazon Linux 2023 (AL2023) version 2023.12.20261219."
  - url: "https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.20261215.html"
    title: "Amazon Linux 2023 version 2023.12.20261215 release notes"
    publisher: "Amazon Web Services"
    published: null
    accessed: "2026-12-16"
    kind: "release-notes"
    quote: "These are the release notes for Amazon Linux 2023 (AL2023) version 2023.12.20261215."
  - url: https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html
    title: Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023
    publisher: Amazon Web Services
    published: null
    accessed: 2026-12-03
    kind: documentation
    quote: The system-wide cryptographic policies on AL2023 now supports post-quantum cryptography (PQC) via a new PQ subpolicy.
headline_scope: tls
scope_sources:
  - url: https://docs.aws.amazon.com/linux/al2023/release-notes/all-packages-AL2023.12.html
    title: Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023
    published: null
    accessed: 2026-12-03
    quote: 3.5.8-1.amzn2023.0.3
    id: key-exchange-1
  - url: https://docs.aws.amazon.com/linux/al2023/release-notes/all-packages-AL2023.12.html
    title: Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023
    published: null
    accessed: 2026-12-03
    quote: 9.9p1-10.amzn2023.0.2
    id: key-exchange-2
  - url: https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html
    title: Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023
    published: null
    accessed: 2026-12-03
    quote: After applying the PQ subpolicy, hybrid post-quantum key exchange
    id: key-exchange-3
  - url: https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html
    title: Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023
    published: null
    accessed: 2026-12-03
    quote: AL2023.12 or higher
    id: key-exchange-4
  - url: https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html
    title: Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023
    published: null
    accessed: 2026-12-03
    quote: post-quantum digital signatures using the Module-Lattice-Based Digital Signature Standard
    id: signatures-1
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
    applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.5.8 and the built-in TLS groups.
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
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.5.8 and the built-in TLS groups.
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
      - key-exchange-4
      - signatures-1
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
description: Amazon Linux is a Linux distribution for running applications on AWS.
description_source: https://aws.amazon.com/linux/amazon-linux-2023/
latest_known_version: 2023.12.20261219
latest_known_version_source: https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.20261219.html
latest_known_version_checked: 2026-12-24
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases:
  - os/amazon-linux-2
  - os/amazon-linux-2023
versions:
  - version: "2"
    released: null
    source: https://docs.aws.amazon.com/linux/al2023/ug/amzn2-al2023-ami.html
    key_exchange:
      status: not-pq
      since_version: null
      algorithm: null
      note: "inherits from: openssl 1.0.2k (stock library predates built-in ML-KEM), OpenSSH 7.4p1 (predates upstream hybrid support)."
      sources:
        - url: https://docs.aws.amazon.com/linux/al2023/ug/amzn2-al2023-ami.html
          title: Comparing packages installed on Amazon Linux 2 and Amazon Linux 2023 AMIs - Amazon Linux 2023Comparing packages installed on Amazon Linux 2 and Amazon Linux 2023 AMIs - Amazon Linux 2023
          published: null
          accessed: 2026-12-03
          quote: openssl 1.0.2k 3.0.8
        - url: https://docs.aws.amazon.com/linux/al2023/ug/amzn2-al2023-ami.html
          title: Comparing packages installed on Amazon Linux 2 and Amazon Linux 2023 AMIs - Amazon Linux 2023Comparing packages installed on Amazon Linux 2 and Amazon Linux 2023 AMIs - Amazon Linux 2023
          published: null
          accessed: 2026-12-03
          quote: openssh 7.4p1 8.7p1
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
    summary: Amazon’s base AMI comparison pairs OpenSSL 1.0.2k with OpenSSH 7.4p1.
    scopes:
      - id: tls
        label: Packaged OpenSSL TLS
        operation: tls
        plane: data
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 1.0.2k and the built-in TLS groups.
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
            note: Packaged OpenSSL 1.0.2k predates built-in ML-KEM. This applies to applications that select the stock TLS provider.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
              - key-exchange-3
          - role: server
            capability: key_exchange
            status: not-pq
            note: Packaged OpenSSL 1.0.2k predates built-in ML-KEM. This applies to applications that select the stock TLS provider.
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
            applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 1.0.2k and the built-in TLS groups.
            feature: Built-in TLS ML-KEM
            source_refs:
              - key-exchange-1
              - key-exchange-3
            selection: selected
            evaluation:
              status: blocked
              note: Packaged OpenSSL 1.0.2k predates built-in ML-KEM. Use a compatible TLS build when this group is required.
              bound_version: 1.0.2k
              source_refs:
                - key-exchange-1
                - key-exchange-3
      - id: openssh-client
        label: Packaged OpenSSH client transport
        operation: ssh
        plane: data
        applies_when: The packaged OpenSSH 7.4p1 client. The OpenSSL TLS finding is a separate path.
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
      - url: https://docs.aws.amazon.com/linux/al2023/ug/amzn2-al2023-ami.html
        title: Comparing packages installed on Amazon Linux 2 and Amazon Linux 2023 AMIs - Amazon Linux 2023Comparing packages installed on Amazon Linux 2 and Amazon Linux 2023 AMIs - Amazon Linux 2023
        published: null
        accessed: 2026-12-03
        quote: openssl 1.0.2k 3.0.8
        id: key-exchange-1
      - url: https://docs.aws.amazon.com/linux/al2023/ug/amzn2-al2023-ami.html
        title: Comparing packages installed on Amazon Linux 2 and Amazon Linux 2023 AMIs - Amazon Linux 2023Comparing packages installed on Amazon Linux 2 and Amazon Linux 2023 AMIs - Amazon Linux 2023
        published: null
        accessed: 2026-12-03
        quote: openssh 7.4p1 8.7p1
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
  - version: "2023.12"
    released: null
    source: https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes.html
    key_exchange:
      status: pq-opt-in
      since_version: "2023.12"
      algorithm: X25519MLKEM768
      note: "inherits from: openssl 3.5.8 (apply the PQ subpolicy), OpenSSH 9.9p1 (check the SSH crypto policy separately)."
      sources:
        - url: https://docs.aws.amazon.com/linux/al2023/release-notes/all-packages-AL2023.12.html
          title: Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023
          published: null
          accessed: 2026-12-03
          quote: 3.5.8-1.amzn2023.0.3
        - url: https://docs.aws.amazon.com/linux/al2023/release-notes/all-packages-AL2023.12.html
          title: Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023
          published: null
          accessed: 2026-12-03
          quote: 9.9p1-10.amzn2023.0.2
        - url: https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html
          title: Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023
          published: null
          accessed: 2026-12-03
          quote: After applying the PQ subpolicy, hybrid post-quantum key exchange
        - url: https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html
          title: Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023
          published: null
          accessed: 2026-12-03
          quote: AL2023.12 or higher
    signatures:
      status: pq-opt-in
      since_version: "2023.12"
      algorithm: ML-DSA
      note: Enable the PQ policy and provision matching credentials.
      sources:
        - url: https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html
          title: Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023
          published: null
          accessed: 2026-12-03
          quote: post-quantum digital signatures using the Module-Lattice-Based Digital Signature Standard
    summary: The 2023.12.20261021 package snapshot pairs OpenSSL 3.5.8 with OpenSSH 9.9p1.
    scopes:
      - id: tls
        label: Packaged OpenSSL TLS
        operation: tls
        plane: data
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.5.8 and the built-in TLS groups.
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
            applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 3.5.8 and the built-in TLS groups.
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
          - key-exchange-4
          - signatures-1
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
      - url: https://docs.aws.amazon.com/linux/al2023/release-notes/all-packages-AL2023.12.html
        title: Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023
        published: null
        accessed: 2026-12-03
        quote: 3.5.8-1.amzn2023.0.3
        id: key-exchange-1
      - url: https://docs.aws.amazon.com/linux/al2023/release-notes/all-packages-AL2023.12.html
        title: Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023
        published: null
        accessed: 2026-12-03
        quote: 9.9p1-10.amzn2023.0.2
        id: key-exchange-2
      - url: https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html
        title: Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023
        published: null
        accessed: 2026-12-03
        quote: After applying the PQ subpolicy, hybrid post-quantum key exchange
        id: key-exchange-3
      - url: https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html
        title: Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023
        published: null
        accessed: 2026-12-03
        quote: AL2023.12 or higher
        id: key-exchange-4
      - url: https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html
        title: Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023
        published: null
        accessed: 2026-12-03
        quote: post-quantum digital signatures using the Module-Lattice-Based Digital Signature Standard
        id: signatures-1
      - id: ssh-default
        url: https://www.openssh.org/pq.html
        title: OpenSSH post-quantum cryptography
        quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
        published: null
        accessed: 2026-12-03
    statements:
      - url: https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html
        title: Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023
        publisher: Amazon Web Services
        published: null
        accessed: 2026-12-03
        kind: documentation
        quote: The system-wide cryptographic policies on AL2023 now supports post-quantum cryptography (PQC) via a new PQ subpolicy.
    statement_hosts:
      - docs.aws.amazon.com
---

The 2023.12.20261021 package snapshot pairs OpenSSL 3.5.8 with OpenSSH 9.9p1.

## Official statements

- [Amazon Linux 2023 version 2023.12.20261219 release notes](<https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.20261219.html>) · read 2026-12-24
- [Amazon Linux 2023 version 2023.12.20261215 release notes](<https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.20261215.html>) · read 2026-12-16
- [Enable Post-Quantum Cryptography &#40;PQC&#41; on AL2023 - Amazon Linux 2023](<https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html>) · read 2026-12-03
