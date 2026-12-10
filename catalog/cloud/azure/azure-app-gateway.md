---
schema_version: 3
description: Azure Application Gateway distributes and routes HTTP traffic to web applications.
description_source: https://learn.microsoft.com/en-us/azure/application-gateway/application-gateway-ssl-policy-overview
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "azure-app-gateway"
name: "Application Gateway v2 TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: "azure"
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "A protocol version does not identify the negotiated group."
  sources:
    - url: "https://learn.microsoft.com/en-us/azure/application-gateway/application-gateway-ssl-policy-overview"
      title: "TLS policy overview for Azure Application Gateway | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "The connections to backend servers prefer TLS 1.3 when available"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Check the TLS group at the gateway frontend and backend independently."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "shared"
responsibility_note: "Azure manages the gateway. The customer configures its TLS policy and backend."
docs_url: "https://learn.microsoft.com/en-us/azure/application-gateway/application-gateway-ssl-policy-overview"
docs_title: "TLS policy overview for Azure Application Gateway | Microsoft Learn"
how_to_check: "Check the TLS group at the gateway frontend and backend independently."
headline_scope: tls
scope_sources:
  - url: https://learn.microsoft.com/en-us/azure/application-gateway/application-gateway-ssl-policy-overview
    title: TLS policy overview for Azure Application Gateway | Microsoft Learn
    published: null
    accessed: '2026-12-03'
    quote: The connections to backend servers prefer TLS 1.3 when available
    id: key-exchange-1
scopes:
  - id: tls
    label: Application Gateway to backend TLS
    operation: tls
    plane: data
    applies_when: Check the TLS group at the gateway frontend and backend independently.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: The backend TLS version preference does not establish the group offered by Application Gateway.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: frontend-tls
    label: Client to Application Gateway TLS
    operation: tls
    plane: data
    applies_when: TLS terminated by the Application Gateway frontend. The backend connection has a separate scope.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check the TLS group at the gateway frontend and backend independently.
