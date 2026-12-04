---
schema_version: 2
id: "ubuntu-20-04"
name: "Ubuntu 20.04"
kind: "os"
ecosystem: "os"
vendor: "Canonical"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "inherits from: openssl 1.1.1f-1ubuntu2 (stock library predates built-in ML-KEM), OpenSSH 1:8.2p1-4 (experimental NTRU Prime + X25519 upstream from 8.0)."
  sources:
    - url: "https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/focal&pocket=Release&ws.size=1"
      title: "Launchpad · openssl 1.1.1f-1ubuntu2 in focal"
      published: null
      accessed: "2026-12-03"
      quote: "openssl 1.1.1f-1ubuntu2 in focal"
    - url: "https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/focal&pocket=Release&ws.size=1"
      title: "Launchpad · openssh 1:8.2p1-4 in focal"
      published: null
      accessed: "2026-12-03"
      quote: "openssh 1:8.2p1-4 in focal"
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "Support for ML-KEM was added in OpenSSL 3.5."
    - url: "https://www.openssh.org/txt/release-8.0"
      title: "www.openssh.org/txt/release-8.0"
      published: null
      accessed: "2026-12-03"
      quote: "Add experimental quantum-computing resistant key exchange method"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Default TLS certificate authentication for this OS release was not established."
  sources: []
summary: "The release pocket pairs OpenSSL 1.1.1f-1ubuntu2 with OpenSSH 1:8.2p1-4."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/focal&pocket=Release&ws.size=1
    title: Launchpad · openssl 1.1.1f-1ubuntu2 in focal
    published: null
    accessed: '2026-12-03'
    quote: openssl 1.1.1f-1ubuntu2 in focal
    id: key-exchange-1
  - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/focal&pocket=Release&ws.size=1
    title: Launchpad · openssh 1:8.2p1-4 in focal
    published: null
    accessed: '2026-12-03'
    quote: openssh 1:8.2p1-4 in focal
    id: key-exchange-2
  - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
    title: SSL_CTX_set1_curves - OpenSSL Documentation
    published: null
    accessed: '2026-12-03'
    quote: Support for ML-KEM was added in OpenSSL 3.5.
    id: key-exchange-3
  - url: https://www.openssh.org/txt/release-8.0
    title: www.openssh.org/txt/release-8.0
    published: null
    accessed: '2026-12-03'
    quote: Add experimental quantum-computing resistant key exchange method
    id: key-exchange-4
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
---

The release pocket pairs OpenSSL 1.1.1f-1ubuntu2 with OpenSSH 1:8.2p1-4.
