---
schema_version: 1
id: "azure-expressroute"
name: "ExpressRoute Direct physical link"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: "azure"
uses_public_key_crypto: "no"
key_exchange:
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
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://learn.microsoft.com/en-us/azure/expressroute/expressroute-about-encryption"
docs_title: "About encryption for Azure ExpressRoute | Microsoft Learn"
how_to_check: "Configure MACsec where appropriate and verify any overlaid IPsec or application TLS separately."
---

Configure MACsec where appropriate and verify any overlaid IPsec or application TLS separately.
