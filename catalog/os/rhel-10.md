---
schema_version: 2
id: "rhel-10"
name: "RHEL 10"
kind: "os"
ecosystem: "os"
vendor: "Red Hat"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "10.1"
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl 3.5.9 (10.0 opt-in, 10.1 prefers hybrid), OpenSSH 9.9p1 (hybrid ML-KEM default from 10.1)."
  sources:
    - url: "https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi10/10/x86_64/baseos/os/repodata/580237643a07fcfa21973bbbddacdf315d512e43668e0a9ed58cd5087336bdca-primary.xml.gz"
      title: "Red Hat UBI 10 BaseOS package metadata"
      published: null
      accessed: "2026-12-03"
      quote: "openssl-3.5.9-1.el10_3.x86_64.rpm"
    - url: "https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi10/10/x86_64/baseos/os/repodata/580237643a07fcfa21973bbbddacdf315d512e43668e0a9ed58cd5087336bdca-primary.xml.gz"
      title: "Red Hat UBI 10 BaseOS package metadata"
      published: null
      accessed: "2026-12-03"
      quote: "openssh-9.9p1-34.el10_3.x86_64.rpm"
    - url: "https://access.redhat.com/security/pqc/rhel"
      title: "Red Hat Enterprise Linux - Post-Quantum Cryptography | Red Hat Customer Portal"
      published: null
      accessed: "2026-12-03"
      quote: "TLS 1.3 and OpenSSH KEX are quantum-safe by default in RHEL 10.1"
signatures:
  status: "pq-opt-in"
  since_version: "10.1"
  algorithm: "ML-DSA"
  note: "TLS authentication requires a compatible private certificate; Red Hat separately began hybrid RPM signing."
  sources:
    - url: "https://access.redhat.com/security/pqc/rhel"
      title: "Red Hat Enterprise Linux - Post-Quantum Cryptography | Red Hat Customer Portal"
      published: null
      accessed: "2026-12-03"
      quote: "Private CAs or self-signed certs can be created with ML-DSA and used"
    - url: "https://www.redhat.com/en/blog/whats-new-post-quantum-cryptography-rhel-101"
      title: "What’s new in post-quantum cryptography in RHEL 10.1"
      published: "2026-02-04"
      accessed: "2026-12-03"
      quote: "has started signing its RPM packages with this key"
summary: "Red Hat’s public UBI BaseOS index pairs OpenSSL 3.5.9 with OpenSSH 9.9p1."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "access.redhat.com"
  - "www.redhat.com"
statements:
  - url: "https://www.redhat.com/en/blog/whats-new-post-quantum-cryptography-rhel-101"
    title: "What’s new in post-quantum cryptography in RHEL 10.1"
    published: "2026-02-04"
    accessed: "2026-12-03"
    quote: "This means TLS and SSH connections from and to RHEL 10.1 or later will automatically use post-quantum key exchange where available."
    publisher: "Red Hat"
    kind: "announcement"
  - url: "https://www.redhat.com/en/blog/post-quantum-cryptography-red-hat-enterprise-linux-10"
    title: "Post-quantum cryptography in Red Hat Enterprise Linux 10"
    published: "2025-05-20"
    accessed: "2026-12-03"
    quote: "In RHEL 10.0, ML-KEM is available for Transport Layer Security (TLS) connections in OpenSSL, GnuTLS and NSS, and for SSH connections in OpenSSH."
    publisher: "Red Hat"
    kind: "documentation"
  - url: "https://access.redhat.com/security/pqc/rhel"
    title: "Red Hat Enterprise Linux - Post-Quantum Cryptography - Red Hat Customer Portal"
    publisher: "Red Hat"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Base core networks like TLS 1.3 and OpenSSH KEX are quantum-safe by default in RHEL 10.1 via hybrid ML-KEM key encapsulation."
headline_scope: tls
scope_sources:
  - url: https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi10/10/x86_64/baseos/os/repodata/580237643a07fcfa21973bbbddacdf315d512e43668e0a9ed58cd5087336bdca-primary.xml.gz
    title: Red Hat UBI 10 BaseOS package metadata
    published: null
    accessed: '2026-12-03'
    quote: openssl-3.5.9-1.el10_3.x86_64.rpm
    id: key-exchange-1
  - url: https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi10/10/x86_64/baseos/os/repodata/580237643a07fcfa21973bbbddacdf315d512e43668e0a9ed58cd5087336bdca-primary.xml.gz
    title: Red Hat UBI 10 BaseOS package metadata
    published: null
    accessed: '2026-12-03'
    quote: openssh-9.9p1-34.el10_3.x86_64.rpm
    id: key-exchange-2
  - url: https://access.redhat.com/security/pqc/rhel
    title: Red Hat Enterprise Linux - Post-Quantum Cryptography | Red Hat Customer Portal
    published: null
    accessed: '2026-12-03'
    quote: TLS 1.3 and OpenSSH KEX are quantum-safe by default in RHEL 10.1
    id: key-exchange-3
  - url: https://access.redhat.com/security/pqc/rhel
    title: Red Hat Enterprise Linux - Post-Quantum Cryptography | Red Hat Customer Portal
    published: null
    accessed: '2026-12-03'
    quote: Private CAs or self-signed certs can be created with ML-DSA and used
    id: signatures-1
  - url: https://www.redhat.com/en/blog/whats-new-post-quantum-cryptography-rhel-101
    title: What’s new in post-quantum cryptography in RHEL 10.1
    published: '2026-02-04'
    accessed: '2026-12-03'
    quote: has started signing its RPM packages with this key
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
        status: pq-default
        note: The documented distribution policy prefers hybrid TLS when the application uses this OpenSSL stack.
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

Red Hat’s public UBI BaseOS index pairs OpenSSL 3.5.9 with OpenSSH 9.9p1.

## Official statements

- [What’s new in post-quantum cryptography in RHEL 10.1](<https://www.redhat.com/en/blog/whats-new-post-quantum-cryptography-rhel-101>) · 2026-02-04
- [Post-quantum cryptography in Red Hat Enterprise Linux 10](<https://www.redhat.com/en/blog/post-quantum-cryptography-red-hat-enterprise-linux-10>) · 2025-05-20
- [Red Hat Enterprise Linux - Post-Quantum Cryptography - Red Hat Customer Portal](<https://access.redhat.com/security/pqc/rhel>) · read 2026-12-03
