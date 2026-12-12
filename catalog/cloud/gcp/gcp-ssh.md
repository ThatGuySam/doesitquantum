---
schema_version: 3
description: Compute Engine provides SSH access to virtual machines.
description_source: https://docs.cloud.google.com/compute/docs/connect/ssh-best-practices/post-quantum-ssh
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "gcp-ssh"
name: "Compute Engine VM SSH"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Google Cloud"
parent: "gcp"
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "mlkem768x25519-sha256"
  note: "Earlier catalog scope and release details include guest OpenSSH 10.0."
  sources:
    - url: "https://docs.cloud.google.com/compute/docs/connect/ssh-best-practices/post-quantum-ssh"
      title: "Best practices for using post-quantum SSH | Compute Engine | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "VMs running OpenSSH 10.0 or later also support mlkem768x25519-sha256 by default."
signatures:
  status: not-pq
  since_version: guest OpenSSH 10.0
  algorithm: Ed25519, ECDSA and RSA
  note: The Google guide’s guest OpenSSH 10.0 baseline uses classical host-key signature algorithms. Google’s upload service lets the guest SSH software enforce user key algorithms independently.
  sources:
    - url: https://raw.githubusercontent.com/openssh/openssh-portable/V_10_0_P1/sshd_config.5
      title: OpenSSH 10.0p1 sshd_config manual
      published: null
      accessed: 2026-12-11
      quote: rsa-sha2-512,rsa-sha2-256
    - url: https://docs.cloud.google.com/compute/docs/connect/create-ssh-keys
      title: Create SSH keys | Compute Engine | Google Cloud Documentation
      published: null
      accessed: 2026-12-11
      quote: doesn't restrict or validate the cryptographic algorithm of the SSH keys you upload
summary: Compute Engine guests using OpenSSH 10.0 prefer hybrid key exchange with compatible clients. Host key signatures remain classical.
last_verified: 2026-12-11
confidence: "primary"
responsibility: "customer-configured"
effective: "Guest OpenSSH 10.0 for ML-KEM"
how_to_check: "Check the OpenSSH versions on the VM and client. OpenSSH 9.0 and later also support an earlier hybrid algorithm."
docs_url: "https://docs.cloud.google.com/compute/docs/connect/ssh-best-practices/post-quantum-ssh"
docs_title: "Best practices for using post-quantum SSH | Compute Engine | Google Cloud Documentation"
statements:
  - url: "https://docs.cloud.google.com/compute/docs/connect/ssh-best-practices/post-quantum-ssh"
    title: "Best practices for using post-quantum SSH | Compute Engine | Google Cloud Documentation"
    publisher: "Google Cloud"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "VMs running OpenSSH 10.0 or later also support mlkem768x25519-sha256 by default."
headline_scope: ssh
scope_sources:
  - url: https://docs.cloud.google.com/compute/docs/connect/ssh-best-practices/post-quantum-ssh
    title: Best practices for using post-quantum SSH | Compute Engine | Google Cloud Documentation
    published: null
    accessed: 2026-12-03
    quote: VMs running OpenSSH 10.0 or later also support mlkem768x25519-sha256 by default.
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/openssh/openssh-portable/V_10_0_P1/sshd_config.5
    title: OpenSSH 10.0p1 sshd_config manual
    published: null
    accessed: 2026-12-11
    quote: rsa-sha2-512,rsa-sha2-256
    id: search-gap-signatures-1
  - url: https://docs.cloud.google.com/compute/docs/connect/create-ssh-keys
    title: Create SSH keys | Compute Engine | Google Cloud Documentation
    published: null
    accessed: 2026-12-11
    quote: doesn't restrict or validate the cryptographic algorithm of the SSH keys you upload
    id: search-gap-signatures-2
scopes:
  - id: ssh
    label: Compute Engine guest OpenSSH listener
    operation: ssh
    plane: data
    applies_when: Compute Engine guest VMs running stock OpenSSH 10.0 or later, with a compatible SSH client.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        note: Compute Engine guest VMs running stock OpenSSH 10.0 or later, with a compatible SSH client.
        basis: primary
        since_version: guest OpenSSH 10.0
        algorithm: mlkem768x25519-sha256
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: not-pq
        note: The Google guide’s guest OpenSSH 10.0 baseline uses classical host-key signature algorithms. Google’s upload service lets the guest SSH software enforce user key algorithms independently.
        basis: primary
        since_version: guest OpenSSH 10.0
        algorithm: Ed25519, ECDSA and RSA
        source_refs:
          - search-gap-signatures-1
          - search-gap-signatures-2
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: server
        capability: key_exchange
        group: openssh-sshd
        target: server/openssh-sshd
        version_constraint: OpenSSH 10.0 or later
        applies_when: Compute Engine guest VMs running stock OpenSSH 10.0 or later, with a compatible SSH client.
        feature: Guest SSH hybrid transport
        source_refs:
          - key-exchange-1
        selection: selected
        evaluation:
          status: unresolved
          note: The VM’s guest SSH daemon supplies the documented key exchange. Verify the image and configuration.
---

Compute Engine guests using OpenSSH 10.0 prefer hybrid key exchange with compatible clients. Host key signatures remain classical.

## Official statements

- [Best practices for using post-quantum SSH &#124; Compute Engine &#124; Google Cloud Documentation](<https://docs.cloud.google.com/compute/docs/connect/ssh-best-practices/post-quantum-ssh>) · read 2026-12-03

## Official statements

- [Best practices for using post-quantum SSH &#124; Compute Engine &#124; Google Cloud Documentation](<https://docs.cloud.google.com/compute/docs/connect/ssh-best-practices/post-quantum-ssh>) · read 2026-12-03
