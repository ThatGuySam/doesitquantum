---
schema_version: 3
description: Compute Engine provides SSH access to virtual machines.
description_source: https://docs.cloud.google.com/compute/docs/connect/ssh-best-practices/post-quantum-ssh
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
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
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Update OpenSSH in both the VM and the client and check host and user key types separately."
last_verified: "2026-12-09"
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
    accessed: '2026-12-03'
    quote: VMs running OpenSSH 10.0 or later also support mlkem768x25519-sha256 by default.
    id: key-exchange-1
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

Update OpenSSH in both the VM and the client and check host and user key types separately.

## Official statements

- [Best practices for using post-quantum SSH &#124; Compute Engine &#124; Google Cloud Documentation](<https://docs.cloud.google.com/compute/docs/connect/ssh-best-practices/post-quantum-ssh>) · read 2026-12-03
