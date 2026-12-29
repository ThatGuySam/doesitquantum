---
schema_version: 3
description: Arch Linux is a rolling-release Linux distribution.
description_source: https://archlinux.org/about/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "arch-linux"
name: "Arch Linux"
kind: "os"
ecosystem: "os"
vendor: "Arch Linux"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl 4.1.1-1 (library default inferred from package and upstream policy), OpenSSH 10.6p2-1 (ML-KEM + X25519 preferred upstream)."
  sources:
    - url: "https://archlinux.org/packages/core/x86_64/openssl/json/"
      title: "archlinux.org/packages/core/x86_64/openssl/json/"
      published: null
      accessed: "2026-12-03"
      quote: "openssl-4.1.1-1-x86_64.pkg.tar.zst"
    - url: "https://archlinux.org/packages/core/x86_64/openssh/json/"
      title: "archlinux.org/packages/core/x86_64/openssh/json/"
      published: null
      accessed: "2026-12-03"
      quote: "openssh-10.6p2-1-x86_64.pkg.tar.zst"
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares."
    - url: "https://www.openssh.org/pq.html"
      title: "OpenSSH: Post-Quantum Cryptography"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0"
signatures:
  status: "pq-opt-in"
  requires: [setting]
  since_version: null
  algorithm: "ML-DSA"
  note: "inherits from: openssl >= 3.5; TLS authentication needs a compatible certificate and policy."
  sources:
    - url: "https://archlinux.org/packages/core/x86_64/openssl/json/"
      title: "archlinux.org/packages/core/x86_64/openssl/json/"
      published: null
      accessed: "2026-12-03"
      quote: "openssl-4.1.1-1-x86_64.pkg.tar.zst"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-4.1.1/doc/man3/SSL_CONF_cmd.pod"
      title: "OpenSSL 4.1.1 Certificate configuration"
      published: null
      accessed: "2026-12-28"
      quote: "B<Certificate>\n\nAttempts to use the file B<value> as the certificate for the appropriate\ncontext."
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-4.1.1/ssl/t1_lib.c"
      title: "OpenSSL 4.1.1 TLS signature selection"
      published: null
      accessed: "2026-12-28"
      quote: "Choose an appropriate signature algorithm based on available certificates"
summary: Arch's OpenSSL and OpenSSH packages inherit upstream hybrid TLS and SSH key-exchange defaults with compatible peers. Check installed versions and application overrides. ML-DSA TLS authentication needs certificates and setup.
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://archlinux.org/packages/core/x86_64/openssl/json/
    title: archlinux.org/packages/core/x86_64/openssl/json/
    published: null
    accessed: '2026-12-03'
    quote: openssl-4.1.1-1-x86_64.pkg.tar.zst
    id: key-exchange-1
  - url: https://archlinux.org/packages/core/x86_64/openssh/json/
    title: archlinux.org/packages/core/x86_64/openssh/json/
    published: null
    accessed: '2026-12-03'
    quote: openssh-10.6p2-1-x86_64.pkg.tar.zst
    id: key-exchange-2
  - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
    title: SSL_CTX_set1_curves - OpenSSL Documentation
    published: null
    accessed: '2026-12-03'
    quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
    id: key-exchange-3
  - url: https://www.openssh.org/pq.html
    title: 'OpenSSH: Post-Quantum Cryptography'
    published: null
    accessed: '2026-12-03'
    quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
    id: key-exchange-4
  - url: https://archlinux.org/packages/core/x86_64/openssl/json/
    title: archlinux.org/packages/core/x86_64/openssl/json/
    published: null
    accessed: '2026-12-03'
    quote: openssl-4.1.1-1-x86_64.pkg.tar.zst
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
    applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 4.1.1-1 and the built-in TLS groups.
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
        applies_when: The cataloged distribution package snapshot, for applications using packaged OpenSSL 4.1.1-1 and the built-in TLS groups.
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
    applies_when: The packaged OpenSSH 10.6p2 client using its default KexAlgorithms with a compatible peer.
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
        applies_when: The packaged OpenSSH 10.6p2 client using its default KexAlgorithms with a compatible peer.
        feature: Packaged SSH client transport
        source_refs:
          - key-exchange-2
          - ssh-default
        selection: selected
        evaluation:
          status: unresolved
          note: The package provides the SSH client implementation for this scope.
---

Arch's OpenSSL and OpenSSH packages inherit upstream hybrid TLS and SSH key-exchange defaults with compatible peers. Check installed versions and application overrides. ML-DSA TLS authentication needs certificates and setup.
