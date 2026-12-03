---
schema_version: 1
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
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://learn.microsoft.com/en-us/azure/virtual-machines/linux/mac-create-ssh-keys"
docs_title: "Create and use an SSH key pair for Linux VMs in Azure - Azure Virtual Machines | Microsoft Learn"
how_to_check: "Check the guest OpenSSH configuration separately from the supported Azure provisioning key formats."
---

Check the guest OpenSSH configuration separately from the supported Azure provisioning key formats.
