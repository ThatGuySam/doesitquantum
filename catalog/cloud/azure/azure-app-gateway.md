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
  status: unknown
  since_version: null
  algorithm: null
  note: The v2 TLS policy docs describe frontend protocol versions and cipher suites. The backend TLS connection uses a separate policy. No first-party supported-group list was found for the v2 backend client.
  sources:
    - url: https://learn.microsoft.com/en-us/azure/application-gateway/ssl-overview
      title: Enabling end to end TLS on Azure Application Gateway | Microsoft Learn
      published: null
      accessed: 2026-12-11
      quote: Backend TLS connections are always negotiated using TLS 1.3, and if unavailable, fall back to TLS 1.2.
    - url: https://learn.microsoft.com/en-us/azure/application-gateway/ssl-overview
      title: Enabling end to end TLS on Azure Application Gateway | Microsoft Learn
      published: null
      accessed: 2026-12-11
      quote: In Application Gateway v2 SKU, the TLS policy applies only to frontend traffic.
    - url: https://learn.microsoft.com/en-us/azure/application-gateway/application-gateway-ssl-policy-overview
      title: TLS policy overview for Azure Application Gateway | Microsoft Learn
      published: null
      accessed: 2026-12-03
      quote: The connections to backend servers prefer TLS 1.3 when available
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Microsoft describes backend server certificate validation and says backend mutual TLS is unsupported. The allowed signature schemes for the backend certificates and handshake remain undocumented.
  sources:
    - url: https://learn.microsoft.com/en-us/azure/application-gateway/application-gateway-faq
      title: Frequently asked questions about Application Gateway | Microsoft Learn
      published: null
      accessed: 2026-12-11
      quote: Back-end mutual authentication is currently not supported.
    - url: https://learn.microsoft.com/en-us/azure/application-gateway/ssl-overview
      title: Enabling end to end TLS on Azure Application Gateway | Microsoft Learn
      published: null
      accessed: 2026-12-11
summary: Azure Application Gateway v2's post-quantum key exchange and authentication remain unverified. Backend TLS 1.3 support alone does not establish either. Check frontend and backend negotiation independently.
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
    accessed: 2026-12-03
    quote: The connections to backend servers prefer TLS 1.3 when available
    id: key-exchange-1
  - url: https://learn.microsoft.com/en-us/azure/application-gateway/ssl-overview
    title: Enabling end to end TLS on Azure Application Gateway | Microsoft Learn
    published: null
    accessed: 2026-12-11
    quote: Backend TLS connections are always negotiated using TLS 1.3, and if unavailable, fall back to TLS 1.2.
    id: search-gap-key-exchange-1
  - url: https://learn.microsoft.com/en-us/azure/application-gateway/ssl-overview
    title: Enabling end to end TLS on Azure Application Gateway | Microsoft Learn
    published: null
    accessed: 2026-12-11
    quote: In Application Gateway v2 SKU, the TLS policy applies only to frontend traffic.
    id: search-gap-key-exchange-2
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
        note: The v2 TLS policy docs describe frontend protocol versions and cipher suites. The backend TLS connection uses a separate policy. No first-party supported-group list was found for the v2 backend client.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-gap-key-exchange-1
          - search-gap-key-exchange-2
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

Azure Application Gateway v2's post-quantum key exchange and authentication remain unverified. Backend TLS 1.3 support alone does not establish either. Check frontend and backend negotiation independently.
