---
schema_version: 3
description: Package azcore implements an HTTP request/response middleware pipeline used by Azure SDK clients.
description_source: https://pkg.go.dev/github.com/Azure/azure-sdk-for-go/sdk/azcore
latest_known_version: v1.24.1
latest_known_version_source: https://proxy.golang.org/github.com/!azure/azure-sdk-for-go/sdk/azcore/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: HTTP pipeline core for Azure SDK clients, sending requests via net/http with TLS from crypto/tls.
aliases: []
registry: go/github.com/Azure/azure-sdk-for-go/sdk/azcore
id: github.com/Azure/azure-sdk-for-go/sdk/azcore
name: github.com/Azure/azure-sdk-for-go/sdk/azcore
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
summary: HTTP pipeline core for Azure SDK clients, sending requests via net/http with TLS from crypto/tls.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/Azure/azure-sdk-for-go
dependencies:
  - target: go/github.com/Azure/azure-sdk-for-go/sdk/internal
    constraint: v1.13.1
    usage: runtime
    source: https://proxy.golang.org/github.com/!azure/azure-sdk-for-go/sdk/azcore/@v/v1.24.1.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/github.com/!azure/azure-sdk-for-go/sdk/azcore/@v/v1.24.1.mod
    basis: declared
---

HTTP pipeline core for Azure SDK clients, sending requests via net/http with TLS from crypto/tls.
