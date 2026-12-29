---
id: fedora
name: Fedora Linux
kind: os
ecosystem: os
vendor: Fedora Project
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: pq-default
  since_version: null
  algorithm: X25519MLKEM768
  note: "inherits from: openssl 4.0.3-1.fc45 (Fedora’s packaged DEFAULT policy puts the hybrid group first), OpenSSH 10.6p1-1.fc45 (ML-KEM + X25519 preferred upstream)."
  sources:
    - url: https://packages.fedoraproject.org/pkgs/openssl/openssl/
      title: openssl - Fedora Packages
      published: null
      accessed: 2026-12-03
      quote: Fedora 45 4.0.3-1.fc45
    - url: https://packages.fedoraproject.org/pkgs/openssh/openssh/
      title: openssh - Fedora Packages
      published: null
      accessed: 2026-12-03
      quote: Fedora 45 10.6p1-1.fc45
    - url: https://gitlab.com/redhat-crypto/fedora-crypto-policies/-/raw/c42da77/policies/DEFAULT.pol
      title: gitlab.com/redhat-crypto/fedora-crypto-policies/-/raw/c42da77/policies/DEFAULT.pol
      published: null
      accessed: 2026-12-03
      quote: group = MLKEM768-X25519
    - url: https://packages.fedoraproject.org/pkgs/crypto-policies/crypto-policies/index.html
      title: crypto-policies - Fedora Packages
      published: null
      accessed: 2026-12-03
      quote: Fedora 45 20260713-2.gitc42da77.fc45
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
    - url: https://packages.fedoraproject.org/pkgs/openssl/openssl/
      title: openssl - Fedora Packages
      published: null
      accessed: 2026-12-03
      quote: Fedora 45 4.0.3-1.fc45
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
summary: The stable package index pairs OpenSSL 4.0.3-1.fc45 with OpenSSH 10.6p1-1.fc45.
last_verified: 2026-12-09
confidence: primary
statement_hosts:
  - packages.fedoraproject.org
statements:
  - url: https://packages.fedoraproject.org/pkgs/crypto-policies/crypto-policies/fedora-45.html
    title: Fedora 45 crypto-policies changelog
    published: null
    accessed: 2026-12-03
    quote: "- nss: enable ML-DSA"
    publisher: Fedora Project
    kind: release-notes
headline_scope: tls
scope_sources:
  - url: https://packages.fedoraproject.org/pkgs/openssl/openssl/
    title: openssl - Fedora Packages
    published: null
    accessed: 2026-12-03
    quote: Fedora 45 4.0.3-1.fc45
    id: key-exchange-1
  - url: https://packages.fedoraproject.org/pkgs/openssh/openssh/
    title: openssh - Fedora Packages
    published: null
    accessed: 2026-12-03
    quote: Fedora 45 10.6p1-1.fc45
    id: key-exchange-2
  - url: https://gitlab.com/redhat-crypto/fedora-crypto-policies/-/raw/c42da77/policies/DEFAULT.pol
    title: gitlab.com/redhat-crypto/fedora-crypto-policies/-/raw/c42da77/policies/DEFAULT.pol
    published: null
    accessed: 2026-12-03
    quote: group = MLKEM768-X25519
    id: key-exchange-3
  - url: https://packages.fedoraproject.org/pkgs/crypto-policies/crypto-policies/index.html
    title: crypto-policies - Fedora Packages
    published: null
    accessed: 2026-12-03
    quote: Fedora 45 20260713-2.gitc42da77.fc45
    id: key-exchange-4
  - url: https://www.openssh.org/pq.html
    title: "OpenSSH: Post-Quantum Cryptography"
    published: null
    accessed: 2026-12-03
    quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
    id: key-exchange-5
  - url: https://packages.fedoraproject.org/pkgs/openssl/openssl/
    title: openssl - Fedora Packages
    published: null
    accessed: 2026-12-03
    quote: Fedora 45 4.0.3-1.fc45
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
      - key-exchange-5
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
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 4.0.3 and the built-in TLS groups.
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
    applies_when: The packaged OpenSSH 10.6p1 client using its default KexAlgorithms with a compatible peer.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
      - key-exchange-5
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
        applies_when: The packaged OpenSSH 10.6p1 client using its default KexAlgorithms with a compatible peer.
        feature: Packaged SSH client transport
        source_refs:
          - key-exchange-2
          - ssh-default
        selection: selected
        evaluation:
          status: unresolved
          note: The package provides the SSH client implementation for this scope.
schema_version: 3
description: Fedora is a Linux distribution with editions for desktops, servers, and other environments.
description_source: https://fedoraproject.org/
latest_known_version: "45"
latest_known_version_source: https://fedoraproject.org/workstation/download/
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases:
  - os/fedora-45
versions:
  - version: "45"
    released: null
    source: https://fedoraproject.org/workstation/download/
    key_exchange:
      status: pq-default
      since_version: null
      algorithm: X25519MLKEM768
      note: "inherits from: openssl 4.0.3-1.fc45 (Fedora’s packaged DEFAULT policy puts the hybrid group first), OpenSSH 10.6p1-1.fc45 (ML-KEM + X25519 preferred upstream)."
      sources:
        - url: https://packages.fedoraproject.org/pkgs/openssl/openssl/
          title: openssl - Fedora Packages
          published: null
          accessed: 2026-12-03
          quote: Fedora 45 4.0.3-1.fc45
        - url: https://packages.fedoraproject.org/pkgs/openssh/openssh/
          title: openssh - Fedora Packages
          published: null
          accessed: 2026-12-03
          quote: Fedora 45 10.6p1-1.fc45
        - url: https://gitlab.com/redhat-crypto/fedora-crypto-policies/-/raw/c42da77/policies/DEFAULT.pol
          title: gitlab.com/redhat-crypto/fedora-crypto-policies/-/raw/c42da77/policies/DEFAULT.pol
          published: null
          accessed: 2026-12-03
          quote: group = MLKEM768-X25519
        - url: https://packages.fedoraproject.org/pkgs/crypto-policies/crypto-policies/index.html
          title: crypto-policies - Fedora Packages
          published: null
          accessed: 2026-12-03
          quote: Fedora 45 20260713-2.gitc42da77.fc45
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
        - url: https://packages.fedoraproject.org/pkgs/openssl/openssl/
          title: openssl - Fedora Packages
          published: null
          accessed: 2026-12-03
          quote: Fedora 45 4.0.3-1.fc45
        - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
          title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
          published: null
          accessed: 2026-12-03
          quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    summary: The stable package index pairs OpenSSL 4.0.3-1.fc45 with OpenSSH 10.6p1-1.fc45.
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
          - key-exchange-5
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
            applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 4.0.3 and the built-in TLS groups.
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
        applies_when: The packaged OpenSSH 10.6p1 client using its default KexAlgorithms with a compatible peer.
        roles:
          - client
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
          - key-exchange-5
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
            applies_when: The packaged OpenSSH 10.6p1 client using its default KexAlgorithms with a compatible peer.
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
      - url: https://packages.fedoraproject.org/pkgs/openssl/openssl/
        title: openssl - Fedora Packages
        published: null
        accessed: 2026-12-03
        quote: Fedora 45 4.0.3-1.fc45
        id: key-exchange-1
      - url: https://packages.fedoraproject.org/pkgs/openssh/openssh/
        title: openssh - Fedora Packages
        published: null
        accessed: 2026-12-03
        quote: Fedora 45 10.6p1-1.fc45
        id: key-exchange-2
      - url: https://gitlab.com/redhat-crypto/fedora-crypto-policies/-/raw/c42da77/policies/DEFAULT.pol
        title: gitlab.com/redhat-crypto/fedora-crypto-policies/-/raw/c42da77/policies/DEFAULT.pol
        published: null
        accessed: 2026-12-03
        quote: group = MLKEM768-X25519
        id: key-exchange-3
      - url: https://packages.fedoraproject.org/pkgs/crypto-policies/crypto-policies/index.html
        title: crypto-policies - Fedora Packages
        published: null
        accessed: 2026-12-03
        quote: Fedora 45 20260713-2.gitc42da77.fc45
        id: key-exchange-4
      - url: https://www.openssh.org/pq.html
        title: "OpenSSH: Post-Quantum Cryptography"
        published: null
        accessed: 2026-12-03
        quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
        id: key-exchange-5
      - url: https://packages.fedoraproject.org/pkgs/openssl/openssl/
        title: openssl - Fedora Packages
        published: null
        accessed: 2026-12-03
        quote: Fedora 45 4.0.3-1.fc45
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
      - url: https://packages.fedoraproject.org/pkgs/crypto-policies/crypto-policies/fedora-45.html
        title: Fedora 45 crypto-policies changelog
        published: null
        accessed: 2026-12-03
        quote: "- nss: enable ML-DSA"
        publisher: Fedora Project
        kind: release-notes
    statement_hosts:
      - packages.fedoraproject.org
---

The stable package index pairs OpenSSL 4.0.3-1.fc45 with OpenSSH 10.6p1-1.fc45.

## Official statements

- [Fedora 45 crypto-policies changelog](<https://packages.fedoraproject.org/pkgs/crypto-policies/crypto-policies/fedora-45.html>) · read 2026-12-03
