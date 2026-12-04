---
schema_version: 2
id: "amazon-linux-2023"
name: "Amazon Linux 2023"
kind: "os"
ecosystem: "os"
vendor: "Amazon Web Services"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-opt-in"
  since_version: "2023.12"
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl 3.5.8 (apply the PQ subpolicy), OpenSSH 9.9p1 (check the SSH crypto policy separately)."
  sources:
    - url: "https://docs.aws.amazon.com/linux/al2023/release-notes/all-packages-AL2023.12.html"
      title: "Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023"
      published: null
      accessed: "2026-12-03"
      quote: "3.5.8-1.amzn2023.0.3"
    - url: "https://docs.aws.amazon.com/linux/al2023/release-notes/all-packages-AL2023.12.html"
      title: "Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023"
      published: null
      accessed: "2026-12-03"
      quote: "9.9p1-10.amzn2023.0.2"
    - url: "https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html"
      title: "Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023"
      published: null
      accessed: "2026-12-03"
      quote: "After applying the PQ subpolicy, hybrid post-quantum key exchange"
    - url: "https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html"
      title: "Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023"
      published: null
      accessed: "2026-12-03"
      quote: "AL2023.12 or higher"
signatures:
  status: "pq-opt-in"
  since_version: "2023.12"
  algorithm: "ML-DSA"
  note: "Enable the PQ policy and provision matching credentials."
  sources:
    - url: "https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html"
      title: "Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023"
      published: null
      accessed: "2026-12-03"
      quote: "post-quantum digital signatures using the Module-Lattice-Based Digital Signature Standard"
summary: "The 2023.12.20261021 package snapshot pairs OpenSSL 3.5.8 with OpenSSH 9.9p1."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "docs.aws.amazon.com"
statements:
  - url: "https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html"
    title: "Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023"
    publisher: "Amazon Web Services"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "The system-wide cryptographic policies on AL2023 now supports post-quantum cryptography (PQC) via a new PQ subpolicy."
headline_scope: tls
scope_sources:
  - url: https://docs.aws.amazon.com/linux/al2023/release-notes/all-packages-AL2023.12.html
    title: Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023Amazon Linux 2023 RPM packages as of the 2023.12.20261021
      release - Amazon Linux 2023
    published: null
    accessed: '2026-12-03'
    quote: 3.5.8-1.amzn2023.0.3
    id: key-exchange-1
  - url: https://docs.aws.amazon.com/linux/al2023/release-notes/all-packages-AL2023.12.html
    title: Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023Amazon Linux 2023 RPM packages as of the 2023.12.20261021
      release - Amazon Linux 2023
    published: null
    accessed: '2026-12-03'
    quote: 9.9p1-10.amzn2023.0.2
    id: key-exchange-2
  - url: https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html
    title: Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023
    published: null
    accessed: '2026-12-03'
    quote: After applying the PQ subpolicy, hybrid post-quantum key exchange
    id: key-exchange-3
  - url: https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html
    title: Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023
    published: null
    accessed: '2026-12-03'
    quote: AL2023.12 or higher
    id: key-exchange-4
  - url: https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html
    title: Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023
    published: null
    accessed: '2026-12-03'
    quote: post-quantum digital signatures using the Module-Lattice-Based Digital Signature Standard
    id: signatures-1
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
---

The 2023.12.20261021 package snapshot pairs OpenSSL 3.5.8 with OpenSSH 9.9p1.

## Official statements

- [Enable Post-Quantum Cryptography &#40;PQC&#41; on AL2023 - Amazon Linux 2023](<https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html>) · read 2026-12-03
