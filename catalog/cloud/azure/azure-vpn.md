---
schema_version: 1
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
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "The published site-to-site policy offers only classical groups for IKE key exchange."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-compliance-crypto"
docs_title: "Cryptographic requirements for VPN gateways - Azure VPN Gateway | Microsoft Learn"
---

The published site-to-site policy offers only classical groups for IKE key exchange.
