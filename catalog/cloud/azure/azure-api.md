---
schema_version: 3
description: Azure Resource Manager handles requests that create, configure, and manage Azure resources.
description_source: https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/control-plane-and-data-plane
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "azure-api"
name: "Resource Manager public API TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: "azure"
uses_public_key_crypto: "yes"
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: Microsoft documents the TLS 1.2 floor for Azure Resource Manager. It gives no negotiated group list or hybrid default for management.azure.com. Front Door policy covers a separate service and connection.
  sources:
    - url: https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tls-support
      title: TLS version supported by Azure Resource Manager - Azure Resource Manager | Microsoft Learn
      published: null
      accessed: 2026-12-11
      quote: Azure Resource Manager will stop supporting protocols older than TLS 1.2 on March 1, 2025.
    - url: https://learn.microsoft.com/en-us/azure/frontdoor/tls-key-exchange-policy
      title: TLS Key Exchange Policy - Azure Front Door | Microsoft Learn
      published: null
      accessed: 2026-12-11
      quote: It doesn't configure key exchange on the separate Front Door-to-origin connection.
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The Azure Resource Manager TLS migration and control-plane overview do not specify the management.azure.com leaf certificate key types or TLS signature schemes.
  sources:
    - url: https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tls-support
      title: TLS version supported by Azure Resource Manager - Azure Resource Manager | Microsoft Learn
      published: null
      accessed: 2026-12-11
    - url: https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/control-plane-and-data-plane
      title: Control plane and data plane operations - Azure Resource Manager | Microsoft Learn
      published: null
      accessed: 2026-12-11
summary: Azure Resource Manager’s TLS version requirement leaves both hybrid key exchange and post-quantum authentication unverified. Front Door has a separate TLS configuration.
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
check:
  - kind: "tls"
    host: "management.azure.com"
    port: 443
docs_url: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/control-plane-and-data-plane"
docs_title: "Control plane and data plane operations - Azure Resource Manager | Microsoft Learn"
how_to_check: "Check Resource Manager independently of Front Door when assessing Azure API traffic."
headline_scope: tls
scope_sources:
  - url: https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tls-support
    title: Azure Resource Manager TLS version support
    published: null
    accessed: 2026-12-03
    quote: Azure Resource Manager will no longer support TLS 1.1 or earlier.
    id: key-exchange-1
  - id: trace-provider-2
    url: https://management.azure.com/
    title: management.azure.com:443 · hostname-verified TLS sample
    published: null
    accessed: 2026-12-10
    quote: "Peer Temp Key: ECDH, prime256v1, 256 bits"
  - id: trace-provider-3
    url: https://management.azure.com/
    title: management.azure.com:443 · hostname-verified TLS sample
    published: null
    accessed: 2026-12-10
    quote: "Signature Algorithm: sha384WithRSAEncryption"
  - url: https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tls-support
    title: TLS version supported by Azure Resource Manager - Azure Resource Manager | Microsoft Learn
    published: null
    accessed: 2026-12-11
    quote: Azure Resource Manager will stop supporting protocols older than TLS 1.2 on March 1, 2025.
    id: search-gap-key-exchange-1
  - url: https://learn.microsoft.com/en-us/azure/frontdoor/tls-key-exchange-policy
    title: TLS Key Exchange Policy - Azure Front Door | Microsoft Learn
    published: null
    accessed: 2026-12-11
    quote: It doesn't configure key exchange on the separate Front Door-to-origin connection.
    id: search-gap-key-exchange-2
scopes:
  - id: tls
    label: Resource Manager HTTPS endpoint
    operation: tls
    plane: data
    applies_when: Azure Resource Manager’s TLS version requirement leaves both hybrid key exchange and post-quantum authentication unverified. Front Door has a separate TLS configuration.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: server
        capability: key_exchange
        status: unknown
        note: Microsoft documents the TLS 1.2 floor for Azure Resource Manager. It gives no negotiated group list or hybrid default for management.azure.com. Front Door policy covers a separate service and connection.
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
  - id: trace-2
    label: management.azure.com TLS key exchange
    operation: tls
    plane: data
    applies_when: "TLS 1.3 sample at management.azure.com:443 at 2026-12-10T14:53:58Z. Peer Temp Key: ECDH, prime256v1, 256 bits. The client offered X25519MLKEM768, X25519 and P-256. Other client offers or endpoints can select different algorithms."
    roles:
      - server
    role_coverage: partial
    role_source_refs:
      - trace-provider-2
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: supplier-1
        role: server
        capability: key_exchange
        group: transport
        target: standard/p-256-ecdh
        version_constraint: Observed with OpenSSL 3.6.5 on 2026-12-10
        applies_when: "TLS 1.3 sample at management.azure.com:443 at 2026-12-10T14:53:58Z. Peer Temp Key: ECDH, prime256v1, 256 bits. The client offered X25519MLKEM768, X25519 and P-256. Other client offers or endpoints can select different algorithms."
        feature: management.azure.com TLS key exchange
        source_refs:
          - trace-provider-2
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
  - id: trace-3
    label: management.azure.com TLS authentication
    operation: tls
    plane: data
    applies_when: "TLS 1.3 sample at management.azure.com:443 at 2026-12-10T14:53:58Z. Signature Algorithm: sha384WithRSAEncryption. Peer signature type: rsa_pss_rsae_sha256. Leaf SHA-256 fingerprint 2E:9F:E0:9F:22:C2:25:D5:E2:AF:9E:49:11:15:4F:E0:07:A6:4F:E1:73:01:07:D4:66:44:C0:11:9F:46:5E:DB. Other client offers or endpoints can select different algorithms."
    roles:
      - server
    role_coverage: partial
    role_source_refs:
      - trace-provider-3
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: supplier-1
        role: server
        capability: signatures
        group: transport
        target: standard/rsa
        version_constraint: Observed with OpenSSL 3.6.5 on 2026-12-10
        applies_when: "TLS 1.3 sample at management.azure.com:443 at 2026-12-10T14:53:58Z. Signature Algorithm: sha384WithRSAEncryption. Peer signature type: rsa_pss_rsae_sha256. Leaf SHA-256 fingerprint 2E:9F:E0:9F:22:C2:25:D5:E2:AF:9E:49:11:15:4F:E0:07:A6:4F:E1:73:01:07:D4:66:44:C0:11:9F:46:5E:DB. Other client offers or endpoints can select different algorithms."
        feature: management.azure.com TLS authentication
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
---

Azure Resource Manager’s TLS version requirement leaves both hybrid key exchange and post-quantum authentication unverified. Front Door has a separate TLS configuration.
