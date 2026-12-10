---
schema_version: 3
description: Azure supports SSH access to Linux virtual machines.
description_source: https://learn.microsoft.com/en-us/azure/virtual-machines/linux/mac-create-ssh-keys
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "azure-ssh"
name: "Linux VM SSH and Azure-provisioned keys"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: "azure"
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified key agreement for this scope."
  sources: []
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA / Ed25519"
  note: ""
  sources:
    - url: "https://learn.microsoft.com/en-us/azure/virtual-machines/linux/mac-create-ssh-keys"
      title: "Create and use an SSH key pair for Linux VMs in Azure - Azure Virtual Machines | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "ED25519 Keys with a fixed length of 256 bits"
summary: "Check the guest OpenSSH configuration separately from the supported Azure provisioning key formats."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://learn.microsoft.com/en-us/azure/virtual-machines/linux/mac-create-ssh-keys"
docs_title: "Create and use an SSH key pair for Linux VMs in Azure - Azure Virtual Machines | Microsoft Learn"
how_to_check: "Check the guest OpenSSH configuration separately from the supported Azure provisioning key formats."
headline_scope: key-provisioning
scope_sources:
  - url: https://learn.microsoft.com/en-us/azure/virtual-machines/linux/mac-create-ssh-keys
    title: Create and use an SSH key pair for Linux VMs in Azure - Azure Virtual Machines | Microsoft Learn
    published: null
    accessed: '2026-12-03'
    quote: ED25519 Keys with a fixed length of 256 bits
    id: signatures-1
scopes:
  - id: key-provisioning
    label: Azure VM SSH key provisioning
    operation: key-provisioning
    plane: data
    applies_when: Supported key formats for VM provisioning. The guest runs the SSH listener.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - signatures-1
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: Supported key formats for VM provisioning. The guest runs the SSH listener.
        basis: primary
        since_version: null
        algorithm: RSA / Ed25519
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check the guest OpenSSH configuration separately from the supported Azure provisioning key formats.
