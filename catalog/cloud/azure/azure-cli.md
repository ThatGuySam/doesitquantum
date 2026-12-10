---
schema_version: 3
description: The Azure CLI manages Azure resources from a terminal.
description_source: https://github.com/Azure/azure-cli/blob/dev/src/azure-cli/requirements.py3.windows.txt
latest_known_version: azure-cli-2.94.1
latest_known_version_source: https://api.github.com/repos/Azure/azure-cli/releases/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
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
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://github.com/Azure/azure-cli/blob/dev/src/azure-cli/requirements.py3.windows.txt"
docs_title: "Azure CLI Python dependencies for Windows"
how_to_check: "Identify the TLS library bundled with the installed Azure CLI and verify the destination group."
headline_scope: tls
scope_sources:
  - url: https://github.com/Azure/azure-cli/blob/dev/src/azure-cli/requirements.py3.windows.txt
    title: Azure CLI Python dependencies for Windows
    published: null
    accessed: '2026-12-03'
    quote: urllib3==2.7.0
    id: key-exchange-1
scopes:
  - id: tls
    label: Azure CLI outbound HTTPS
    operation: tls
    plane: data
    applies_when: Identify the TLS library bundled with the installed Azure CLI and verify the destination group.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: The Windows package names urllib3 but leaves the installed client’s key share unverified.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: urllib3
        target: pypi/urllib3
        version_constraint: 2.7.0 in the documented Windows dependency list
        applies_when: Identify the TLS library bundled with the installed Azure CLI and verify the destination group.
        feature: Installed Azure CLI HTTPS transport
        source_refs:
          - key-exchange-1
        selection: selected
        evaluation:
          status: unresolved
          note: The dependency list pins urllib3 but does not establish its linked TLS library or group policy.
---

Identify the TLS library bundled with the installed Azure CLI and verify the destination group.
