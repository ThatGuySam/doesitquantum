---
schema_version: 3
description: Azure VPN Gateway connects Azure virtual networks to other networks and devices.
description_source: https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-compliance-crypto
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "azure-vpn"
name: "VPN Gateway site-to-site custom IKE/IPsec policy"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: "azure"
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: "Classical DH / ECDH"
  note: ""
  sources:
    - url: "https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-compliance-crypto"
      title: "Cryptographic requirements for VPN gateways - Azure VPN Gateway | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "DH group DHGroup24, ECP384, ECP256, DHGroup14, DHGroup2048, DHGroup2, DHGroup1, None"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Site-to-site VPN can authenticate with a preshared key or X.509 certificates on eligible configurations. Microsoft documents certificate handling, but its site-to-site requirements give no allowed IKE_AUTH signature scheme list. A preshared-key configuration uses no digital signature.
  sources:
    - url: https://learn.microsoft.com/en-us/azure/vpn-gateway/site-to-site-certificate-authentication-gateway-about
      title: About Site-to-site VPN Connections with Certificate Authentication - Azure VPN Gateway | Microsoft Learn
      published: null
      accessed: 2026-12-11
      quote: Site-to-site VPN certificate authentication uses X.509 certificates instead of preshared keys.
summary: "The published site-to-site policy offers only classical groups for IKE key exchange."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-compliance-crypto"
docs_title: "Cryptographic requirements for VPN gateways - Azure VPN Gateway | Microsoft Learn"
headline_scope: ikev2
scope_sources:
  - url: https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-compliance-crypto
    title: Cryptographic requirements for VPN gateways - Azure VPN Gateway | Microsoft Learn
    published: null
    accessed: '2026-12-03'
    quote: DH group DHGroup24, ECP384, ECP256, DHGroup14, DHGroup2048, DHGroup2, DHGroup1, None
    id: key-exchange-1
scopes:
  - id: ikev2
    label: Site-to-site VPN IKE exchange
    operation: ikev2
    plane: data
    applies_when: The published site-to-site policy offers only classical groups for IKE key exchange.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: peer
        capability: key_exchange
        status: not-pq
        note: The published site-to-site policy offers only classical groups for IKE key exchange.
        basis: primary
        since_version: null
        algorithm: Classical DH / ECDH
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

The published site-to-site policy offers only classical groups for IKE key exchange.
