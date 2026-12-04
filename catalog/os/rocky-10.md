---
schema_version: 2
id: "rocky-10"
name: "Rocky Linux 10"
kind: "os"
ecosystem: "os"
vendor: "Rocky Linux"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "10.1"
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl 3.5.9 (10.1 prefers hybrid groups), OpenSSH 9.9p1 (distribution crypto policy applies; SSH preference unverified)."
  sources:
    - url: "https://dl.rockylinux.org/pub/rocky/10/BaseOS/x86_64/os/Packages/o/"
      title: "Rocky Linux Repository"
      published: null
      accessed: "2026-12-03"
      quote: "openssl-3.5.9-1.el10_3.x86_64.rpm"
    - url: "https://dl.rockylinux.org/pub/rocky/10/BaseOS/x86_64/os/Packages/o/"
      title: "Rocky Linux Repository"
      published: null
      accessed: "2026-12-03"
      quote: "openssh-9.9p1-34.el10_3.rocky.0.1.x86_64.rpm"
    - url: "https://rockylinux.org/news/rocky-linux-10-1-ga-release"
      title: "Rocky Linux 10.1 Available Now - Rocky Linux"
      published: null
      accessed: "2026-12-03"
      quote: "prioritizes post-quantum over classical algorithms in OpenSSL"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "inherits from: openssl >= 3.5; TLS authentication needs a compatible certificate and policy."
  sources:
    - url: "https://dl.rockylinux.org/pub/rocky/10/BaseOS/x86_64/os/Packages/o/"
      title: "Rocky Linux Repository"
      published: null
      accessed: "2026-12-03"
      quote: "openssl-3.5.9-1.el10_3.x86_64.rpm"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
summary: "The BaseOS x86_64 index pairs OpenSSL 3.5.9 with OpenSSH 9.9p1."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://dl.rockylinux.org/pub/rocky/10/BaseOS/x86_64/os/Packages/o/
    title: Rocky Linux Repository
    published: null
    accessed: '2026-12-03'
    quote: openssl-3.5.9-1.el10_3.x86_64.rpm
    id: key-exchange-1
  - url: https://dl.rockylinux.org/pub/rocky/10/BaseOS/x86_64/os/Packages/o/
    title: Rocky Linux Repository
    published: null
    accessed: '2026-12-03'
    quote: openssh-9.9p1-34.el10_3.rocky.0.1.x86_64.rpm
    id: key-exchange-2
  - url: https://rockylinux.org/news/rocky-linux-10-1-ga-release
    title: Rocky Linux 10.1 Available Now - Rocky Linux
    published: null
    accessed: '2026-12-03'
    quote: prioritizes post-quantum over classical algorithms in OpenSSL
    id: key-exchange-3
  - url: https://dl.rockylinux.org/pub/rocky/10/BaseOS/x86_64/os/Packages/o/
    title: Rocky Linux Repository
    published: null
    accessed: '2026-12-03'
    quote: openssl-3.5.9-1.el10_3.x86_64.rpm
    id: signatures-1
  - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
    title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
    published: null
    accessed: '2026-12-03'
    quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    id: signatures-2
  - id: ssh-default
    url: https://www.openssh.org/pq.html
    title: OpenSSH post-quantum cryptography
    quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
    published: null
    accessed: '2026-12-03'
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
---

The BaseOS x86_64 index pairs OpenSSL 3.5.9 with OpenSSH 9.9p1.
