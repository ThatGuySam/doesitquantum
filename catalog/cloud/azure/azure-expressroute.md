---
schema_version: 1
id: "azure-expressroute"
name: "ExpressRoute Direct physical link"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: "azure"
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Link encryption alone does not establish ML-KEM."
  sources:
    - url: "https://learn.microsoft.com/en-us/azure/expressroute/expressroute-about-encryption"
      title: "About encryption for Azure ExpressRoute | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "MACsec is an IEEE standard that encrypts data at the Media Access Control (MAC) level"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Configure MACsec where appropriate and verify any overlaid IPsec or application TLS separately."
last_verified: "2026-12-03"
confidence: "unverified"
responsibility: "customer-configured"
docs_url: "https://learn.microsoft.com/en-us/azure/expressroute/expressroute-about-encryption"
docs_title: "About encryption for Azure ExpressRoute | Microsoft Learn"
how_to_check: "Configure MACsec where appropriate and verify any overlaid IPsec or application TLS separately."
---

Configure MACsec where appropriate and verify any overlaid IPsec or application TLS separately.
