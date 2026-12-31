---
schema_version: 3
description: Azure Identity provides Microsoft Entra authentication for Azure SDK clients in Python.
description_source: https://pypi.org/pypi/azure-identity/1.27.1/json
latest_known_version: 1.27.1
latest_known_version_source: https://pypi.org/pypi/azure-identity/json
latest_known_version_checked: 2026-12-31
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
  note: "CertificateCredential requires an RSA private key and signs client assertions with RS256. The authority’s TLS certificate and other credentials are separate questions."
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
    - url: https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-identity_1.27.1/sdk/identity/azure-identity/azure/identity/_credentials/certificate.py
      title: Azure Identity 1.27.1 CertificateCredential
      published: null
      accessed: 2026-12-31
      quote: "The certificate must have an RSA private key, because this credential signs assertions using RS256."
summary: CertificateCredential signs client assertions with RS256. TLS key exchange and server authentication remain unverified.
last_verified: 2026-12-31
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

CertificateCredential signs client assertions with RS256. TLS key exchange and server authentication remain unverified.

The application can choose a different authority. This entry covers authentication and excludes subsequent requests to an Azure service.
