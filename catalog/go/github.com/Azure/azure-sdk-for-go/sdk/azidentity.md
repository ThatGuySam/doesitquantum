---
schema_version: 3
description: "Azure Identity supplies Microsoft Entra ID credentials to Azure SDK clients in Go."
description_source: https://raw.githubusercontent.com/Azure/azure-sdk-for-go/sdk/azidentity/v1.15.0/sdk/azidentity/README.md
latest_known_version: v1.15.0
latest_known_version_source: https://proxy.golang.org/github.com/!azure/azure-sdk-for-go/sdk/azidentity/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The package obtains tokens from Microsoft Entra ID through Azure and MSAL clients.
aliases: []
registry: go/github.com/Azure/azure-sdk-for-go/sdk/azidentity
id: github.com/Azure/azure-sdk-for-go/sdk/azidentity
name: github.com/Azure/azure-sdk-for-go/sdk/azidentity
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The package obtains tokens from Microsoft Entra ID through Azure and MSAL clients.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/Azure/azure-sdk-for-go
dependencies:
  - target: go/github.com/Azure/azure-sdk-for-go/sdk/azcore
    constraint: v1.23.3
    usage: runtime
    source: https://proxy.golang.org/github.com/!azure/azure-sdk-for-go/sdk/azidentity/@v/v1.15.0.mod
    basis: declared
  - target: go/github.com/Azure/azure-sdk-for-go/sdk/azidentity/cache
    constraint: v0.4.0
    usage: runtime
    source: https://proxy.golang.org/github.com/!azure/azure-sdk-for-go/sdk/azidentity/@v/v1.15.0.mod
    basis: declared
  - target: go/github.com/Azure/azure-sdk-for-go/sdk/internal
    constraint: v1.13.0
    usage: runtime
    source: https://proxy.golang.org/github.com/!azure/azure-sdk-for-go/sdk/azidentity/@v/v1.15.0.mod
    basis: declared
  - target: go/github.com/AzureAD/microsoft-authentication-library-for-go
    constraint: v1.10.1
    usage: runtime
    source: https://proxy.golang.org/github.com/!azure/azure-sdk-for-go/sdk/azidentity/@v/v1.15.0.mod
    basis: declared
  - target: go/github.com/golang-jwt/jwt/v5
    constraint: v5.3.1
    usage: runtime
    source: https://proxy.golang.org/github.com/!azure/azure-sdk-for-go/sdk/azidentity/@v/v1.15.0.mod
    basis: declared
  - target: go/github.com/google/uuid
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/github.com/!azure/azure-sdk-for-go/sdk/azidentity/@v/v1.15.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/github.com/!azure/azure-sdk-for-go/sdk/azidentity/@v/v1.15.0.mod
    basis: declared
  - target: go/golang.org/x/crypto
    constraint: v0.55.0
    usage: runtime
    source: https://proxy.golang.org/github.com/!azure/azure-sdk-for-go/sdk/azidentity/@v/v1.15.0.mod
    basis: declared
---

The package obtains tokens from Microsoft Entra ID through Azure and MSAL clients.
