---
schema_version: 1
id: "azure-cli"
name: "Azure CLI transport"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: "azure"
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The Windows dependency list identifies urllib3 but does not pin the TLS groups offered on the wire."
  sources:
    - url: "https://github.com/Azure/azure-cli/blob/dev/src/azure-cli/requirements.py3.windows.txt"
      title: "Azure CLI Python dependencies for Windows"
      published: null
      accessed: "2026-12-03"
      quote: "urllib3==2.7.0"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Identify the TLS library bundled with the installed Azure CLI and verify the destination group."
last_verified: "2026-12-03"
confidence: "unverified"
responsibility: "customer-configured"
docs_url: "https://github.com/Azure/azure-cli/blob/dev/src/azure-cli/requirements.py3.windows.txt"
docs_title: "Azure CLI Python dependencies for Windows"
how_to_check: "Identify the TLS library bundled with the installed Azure CLI and verify the destination group."
---

Identify the TLS library bundled with the installed Azure CLI and verify the destination group.
