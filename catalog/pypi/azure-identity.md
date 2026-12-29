---
schema_version: 3
description: Azure Identity provides Microsoft Entra authentication for Azure SDK clients in Python.
description_source: https://pypi.org/pypi/azure-identity/1.27.1/json
latest_known_version: 1.27.1
latest_known_version_source: https://pypi.org/pypi/azure-identity/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The credential classes request access tokens from Microsoft Entra endpoints.
aliases: []
registry: pypi/azure-identity
id: azure-identity
name: Azure Identity
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The selected credential and authority determine which connection needs assessment.
  sources:
    - url: https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-identity_1.27.1/sdk/identity/azure-identity/README.md
      title: Azure Identity 1.27.1 README.md
      published: null
      accessed: 2026-12-29
      quote: Credentials default to authenticating to the Microsoft Entra endpoint for Azure Public Cloud.
    - url: https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-identity_1.27.1/sdk/identity/azure-identity/README.md
      title: Azure Identity 1.27.1 README.md
      published: null
      accessed: 2026-12-29
      quote: The Azure Identity library focuses on OAuth authentication with Microsoft Entra ID.
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The authority’s certificate chain and the credential’s authentication method are separate signature questions.
  sources:
    - url: https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-identity_1.27.1/sdk/identity/azure-identity/README.md
      title: Azure Identity 1.27.1 README.md
      published: null
      accessed: 2026-12-29
      quote: Credentials default to authenticating to the Microsoft Entra endpoint for Azure Public Cloud.
    - url: https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-identity_1.27.1/sdk/identity/azure-identity/README.md
      title: Azure Identity 1.27.1 README.md
      published: null
      accessed: 2026-12-29
      quote: The Azure Identity library focuses on OAuth authentication with Microsoft Entra ID.
summary: The default authority is in Azure Public Cloud. Key exchange and authentication signatures remain unknown.
last_verified: 2026-12-29
confidence: unverified
upstream_url: https://github.com/Azure/azure-sdk-for-python
dependencies:
  - target: pypi/azure-core
    constraint: ">=1.31.0"
    usage: runtime
    source: https://pypi.org/pypi/azure-identity/1.27.1/json
    basis: declared
  - target: pypi/cryptography
    constraint: ">=2.5"
    usage: runtime
    source: https://pypi.org/pypi/azure-identity/1.27.1/json
    basis: declared
  - target: pypi/msal
    constraint: ">=1.39.0"
    usage: runtime
    source: https://pypi.org/pypi/azure-identity/1.27.1/json
    basis: declared
  - target: pypi/msal-extensions
    constraint: ">=1.2.0"
    usage: runtime
    source: https://pypi.org/pypi/azure-identity/1.27.1/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: ">=4.0.0"
    usage: runtime
    source: https://pypi.org/pypi/azure-identity/1.27.1/json
    basis: declared
---

The default authority is in Azure Public Cloud. Key exchange and authentication signatures remain unknown.

The application can choose a different authority. This entry covers authentication and excludes subsequent requests to an Azure service.
