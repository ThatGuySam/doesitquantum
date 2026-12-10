---
schema_version: 3
description: Azure ExpressRoute connects private networks to Microsoft Azure.
description_source: https://learn.microsoft.com/en-us/azure/expressroute/expressroute-about-encryption
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: direct
  reason: The service carries network traffic between private networks and Azure.
aliases: []
id: "azure-expressroute"
name: "ExpressRoute Direct physical link"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: "azure"
uses_public_key_crypto: "no"
key_exchange:
  status: not-pq
  since_version: null
  algorithm: null
  note: The optional ExpressRoute Direct MACsec link uses a pre-shared symmetric key. Overlaid IPsec and application TLS have separate settings.
  sources:
    - url: https://learn.microsoft.com/en-us/azure/expressroute/expressroute-about-encryption
      title: ExpressRoute encryption
      published: null
      accessed: 2026-12-03
      quote: We support the preshared key mode only for MACsec configuration
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "The optional ExpressRoute Direct MACsec link uses a pre-shared symmetric key. Overlaid IPsec and application TLS have separate settings."
  sources:
    - url: "https://learn.microsoft.com/en-us/azure/expressroute/expressroute-about-encryption"
      title: "ExpressRoute encryption"
      published: null
      accessed: "2026-12-03"
      quote: "We support the preshared key mode only for MACsec configuration"
summary: "Configure MACsec where appropriate and verify any overlaid IPsec or application TLS separately."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://learn.microsoft.com/en-us/azure/expressroute/expressroute-about-encryption"
docs_title: "About encryption for Azure ExpressRoute | Microsoft Learn"
how_to_check: "Configure MACsec where appropriate and verify any overlaid IPsec or application TLS separately."
headline_scope: macsec
scope_sources:
  - url: https://learn.microsoft.com/en-us/azure/expressroute/expressroute-about-encryption
    title: ExpressRoute encryption
    published: null
    accessed: '2026-12-03'
    quote: We support the preshared key mode only for MACsec configuration
    id: key-exchange-1
  - url: https://learn.microsoft.com/en-us/azure/expressroute/expressroute-about-encryption
    title: ExpressRoute encryption
    published: null
    accessed: '2026-12-03'
    quote: We support the preshared key mode only for MACsec configuration
    id: signatures-1
scopes:
  - id: macsec
    label: ExpressRoute Direct MACsec
    operation: macsec
    plane: data
    applies_when: Configure MACsec where appropriate and verify any overlaid IPsec or application TLS separately.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-applicable
        note: The optional ExpressRoute Direct MACsec link uses a pre-shared symmetric key. Overlaid IPsec and application TLS have separate settings.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-applicable
        note: The optional ExpressRoute Direct MACsec link uses a pre-shared symmetric key. Overlaid IPsec and application TLS have separate settings.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures:
        status: none
        note: ExpressRoute Direct MACsec uses a pre-shared symmetric key without a public-key signing operation.
        source_refs:
          - key-exchange-1
    requirements: []
dependencies:
  - target: standard/aes-gcm
    constraint: AES-GCM link encryption on ExpressRoute Direct ports with MACsec enabled
    basis: declared
    usage: possible
    phase: runtime
    source: https://learn.microsoft.com/en-us/azure/expressroute/expressroute-about-encryption
---

Configure MACsec where appropriate and verify any overlaid IPsec or application TLS separately.
