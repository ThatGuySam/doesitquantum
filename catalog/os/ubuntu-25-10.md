---
schema_version: 2
id: "ubuntu-25-10"
name: "Ubuntu 25.10"
kind: "os"
ecosystem: "os"
vendor: "Canonical"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "25.10"
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl 3.5.3-1ubuntu2 (Canonical documents the stock preference), OpenSSH 1:10.0p1-5ubuntu5 (ML-KEM + X25519 preferred upstream)."
  sources:
    - url: "https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/questing&pocket=Release&ws.size=1"
      title: "Launchpad · openssl 3.5.3-1ubuntu2 in questing"
      published: null
      accessed: "2026-12-03"
      quote: "openssl 3.5.3-1ubuntu2 in questing"
    - url: "https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/questing&pocket=Release&ws.size=1"
      title: "Launchpad · openssh 1:10.0p1-5ubuntu5 in questing"
      published: null
      accessed: "2026-12-03"
      quote: "openssh 1:10.0p1-5ubuntu5 in questing"
    - url: "https://ubuntu.com/blog/ubuntu-25-10-security-updates"
      title: "What’s new in security for Ubuntu 25.10? | Ubuntu"
      published: null
      accessed: "2026-12-03"
      quote: "The default TLS configuration prefers hybrid post-quantum KEM groups"
    - url: "https://www.openssh.org/pq.html"
      title: "OpenSSH: Post-Quantum Cryptography"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "inherits from: openssl >= 3.5; TLS authentication needs a compatible certificate and policy."
  sources:
    - url: "https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/questing&pocket=Release&ws.size=1"
      title: "Launchpad · openssl 3.5.3-1ubuntu2 in questing"
      published: null
      accessed: "2026-12-03"
      quote: "openssl 3.5.3-1ubuntu2 in questing"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
summary: "The release pocket pairs OpenSSL 3.5.3-1ubuntu2 with OpenSSH 1:10.0p1-5ubuntu5."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "ubuntu.com"
statements:
  - url: "https://ubuntu.com/blog/ubuntu-25-10-security-updates"
    title: "What’s new in security for Ubuntu 25.10?"
    published: "2025-10-21"
    accessed: "2026-12-03"
    quote: "The default TLS configuration prefers hybrid post-quantum KEM groups, balancing future security with present-day compatibility."
    publisher: "Canonical"
    kind: "announcement"
headline_scope: tls
scope_sources:
  - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/questing&pocket=Release&ws.size=1
    title: Launchpad · openssl 3.5.3-1ubuntu2 in questing
    published: null
    accessed: '2026-12-03'
    quote: openssl 3.5.3-1ubuntu2 in questing
    id: key-exchange-1
  - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/questing&pocket=Release&ws.size=1
    title: Launchpad · openssh 1:10.0p1-5ubuntu5 in questing
    published: null
    accessed: '2026-12-03'
    quote: openssh 1:10.0p1-5ubuntu5 in questing
    id: key-exchange-2
  - url: https://ubuntu.com/blog/ubuntu-25-10-security-updates
    title: What’s new in security for Ubuntu 25.10? | Ubuntu
    published: null
    accessed: '2026-12-03'
    quote: The default TLS configuration prefers hybrid post-quantum KEM groups
    id: key-exchange-3
  - url: https://www.openssh.org/pq.html
    title: 'OpenSSH: Post-Quantum Cryptography'
    published: null
    accessed: '2026-12-03'
    quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
    id: key-exchange-4
  - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/questing&pocket=Release&ws.size=1
    title: Launchpad · openssl 3.5.3-1ubuntu2 in questing
    published: null
    accessed: '2026-12-03'
    quote: openssl 3.5.3-1ubuntu2 in questing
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
---

The release pocket pairs OpenSSL 3.5.3-1ubuntu2 with OpenSSH 1:10.0p1-5ubuntu5.

## Official statements

- [What’s new in security for Ubuntu 25.10?](<https://ubuntu.com/blog/ubuntu-25-10-security-updates>) · 2025-10-21
