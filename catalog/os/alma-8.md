---
schema_version: 2
id: "alma-8"
name: "AlmaLinux 8"
kind: "os"
ecosystem: "os"
vendor: "AlmaLinux"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "inherits from: openssl 1.1.1k (stock library predates built-in ML-KEM), OpenSSH 8.0p1 (distribution crypto policy applies; SSH preference unverified)."
  sources:
    - url: "https://repo.almalinux.org/almalinux/8/BaseOS/x86_64/os/Packages/"
      title: "Index of /almalinux/8/BaseOS/x86_64/os/Packages/"
      published: null
      accessed: "2026-12-03"
      quote: "openssl-1.1.1k-19.el8_10.x86_64.rpm"
    - url: "https://repo.almalinux.org/almalinux/8/BaseOS/x86_64/os/Packages/"
      title: "Index of /almalinux/8/BaseOS/x86_64/os/Packages/"
      published: null
      accessed: "2026-12-03"
      quote: "openssh-8.0p1-35.el8_10.x86_64.rpm"
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "Support for ML-KEM was added in OpenSSL 3.5."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Default TLS certificate authentication for this OS release was not established."
  sources: []
summary: "The BaseOS x86_64 index pairs OpenSSL 1.1.1k with OpenSSH 8.0p1."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://repo.almalinux.org/almalinux/8/BaseOS/x86_64/os/Packages/
    title: Index of /almalinux/8/BaseOS/x86_64/os/Packages/
    published: null
    accessed: '2026-12-03'
    quote: openssl-1.1.1k-19.el8_10.x86_64.rpm
    id: key-exchange-1
  - url: https://repo.almalinux.org/almalinux/8/BaseOS/x86_64/os/Packages/
    title: Index of /almalinux/8/BaseOS/x86_64/os/Packages/
    published: null
    accessed: '2026-12-03'
    quote: openssh-8.0p1-35.el8_10.x86_64.rpm
    id: key-exchange-2
  - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
    title: SSL_CTX_set1_curves - OpenSSL Documentation
    published: null
    accessed: '2026-12-03'
    quote: Support for ML-KEM was added in OpenSSL 3.5.
    id: key-exchange-3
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
---

The BaseOS x86_64 index pairs OpenSSL 1.1.1k with OpenSSH 8.0p1.
