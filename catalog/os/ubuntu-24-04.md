---
schema_version: 2
id: "ubuntu-24-04"
name: "Ubuntu 24.04"
kind: "os"
ecosystem: "os"
vendor: "Canonical"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "needs-info"
  since_version: null
  algorithm: null
  note: "inherits from: openssl 3.0.13-0ubuntu3 (stock library predates built-in ML-KEM), OpenSSH 1:9.6p1-3ubuntu13 (sntrup761 + X25519 preferred upstream). Stock TLS and SSH have different defaults, so the OS-wide status depends on the connection."
  sources:
    - url: "https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/noble&pocket=Release&ws.size=1"
      title: "Launchpad · openssl 3.0.13-0ubuntu3 in noble"
      published: null
      accessed: "2026-12-03"
      quote: "openssl 3.0.13-0ubuntu3 in noble"
    - url: "https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/noble&pocket=Release&ws.size=1"
      title: "Launchpad · openssh 1:9.6p1-3ubuntu13 in noble"
      published: null
      accessed: "2026-12-03"
      quote: "openssh 1:9.6p1-3ubuntu13 in noble"
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "Support for ML-KEM was added in OpenSSL 3.5."
    - url: "https://www.openssh.org/pq.html"
      title: "OpenSSH: Post-Quantum Cryptography"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Default TLS certificate authentication for this OS release was not established."
  sources: []
summary: "The release pocket pairs OpenSSL 3.0.13-0ubuntu3 with OpenSSH 1:9.6p1-3ubuntu13."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/noble&pocket=Release&ws.size=1
    title: Launchpad · openssl 3.0.13-0ubuntu3 in noble
    published: null
    accessed: '2026-12-03'
    quote: openssl 3.0.13-0ubuntu3 in noble
    id: key-exchange-1
  - url: https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/noble&pocket=Release&ws.size=1
    title: Launchpad · openssh 1:9.6p1-3ubuntu13 in noble
    published: null
    accessed: '2026-12-03'
    quote: openssh 1:9.6p1-3ubuntu13 in noble
    id: key-exchange-2
  - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
    title: SSL_CTX_set1_curves - OpenSSL Documentation
    published: null
    accessed: '2026-12-03'
    quote: Support for ML-KEM was added in OpenSSL 3.5.
    id: key-exchange-3
  - url: https://www.openssh.org/pq.html
    title: 'OpenSSH: Post-Quantum Cryptography'
    published: null
    accessed: '2026-12-03'
    quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
    id: key-exchange-4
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
---

The release pocket pairs OpenSSL 3.0.13-0ubuntu3 with OpenSSH 1:9.6p1-3ubuntu13.
