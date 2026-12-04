---
schema_version: 2
id: "amazon-linux-2"
name: "Amazon Linux 2"
kind: "os"
ecosystem: "os"
vendor: "Amazon Web Services"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "inherits from: openssl 1.0.2k (stock library predates built-in ML-KEM), OpenSSH 7.4p1 (predates upstream hybrid support)."
  sources:
    - url: "https://docs.aws.amazon.com/linux/al2023/ug/amzn2-al2023-ami.html"
      title: "Comparing packages installed on Amazon Linux 2 and Amazon Linux 2023 AMIs - Amazon Linux 2023Comparing packages installed on Amazon Linux 2 and Amazon Linux 2023 AMIs - Amazon Linux 2023"
      published: null
      accessed: "2026-12-03"
      quote: "openssl 1.0.2k 3.0.8"
    - url: "https://docs.aws.amazon.com/linux/al2023/ug/amzn2-al2023-ami.html"
      title: "Comparing packages installed on Amazon Linux 2 and Amazon Linux 2023 AMIs - Amazon Linux 2023Comparing packages installed on Amazon Linux 2 and Amazon Linux 2023 AMIs - Amazon Linux 2023"
      published: null
      accessed: "2026-12-03"
      quote: "openssh 7.4p1 8.7p1"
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
summary: "Amazon’s base AMI comparison pairs OpenSSL 1.0.2k with OpenSSH 7.4p1."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://docs.aws.amazon.com/linux/al2023/ug/amzn2-al2023-ami.html
    title: Comparing packages installed on Amazon Linux 2 and Amazon Linux 2023 AMIs - Amazon Linux 2023Comparing packages installed on Amazon Linux 2 and
      Amazon Linux 2023 AMIs - Amazon Linux 2023
    published: null
    accessed: '2026-12-03'
    quote: openssl 1.0.2k 3.0.8
    id: key-exchange-1
  - url: https://docs.aws.amazon.com/linux/al2023/ug/amzn2-al2023-ami.html
    title: Comparing packages installed on Amazon Linux 2 and Amazon Linux 2023 AMIs - Amazon Linux 2023Comparing packages installed on Amazon Linux 2 and
      Amazon Linux 2023 AMIs - Amazon Linux 2023
    published: null
    accessed: '2026-12-03'
    quote: openssh 7.4p1 8.7p1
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
---

Amazon’s base AMI comparison pairs OpenSSL 1.0.2k with OpenSSH 7.4p1.
