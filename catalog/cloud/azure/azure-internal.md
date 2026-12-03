---
schema_version: 1
id: "azure-internal"
name: "Datacenter-to-datacenter traffic"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: "azure"
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Microsoft documents MACsec on network links but gives no universal service-to-service hybrid group here."
  sources:
    - url: "https://learn.microsoft.com/en-us/azure/security/fundamentals/encryption-overview"
      title: "Azure encryption overview | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "The underlying network hardware encrypts packets before sending them"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Assess the internal service protocol separately from link encryption."
last_verified: "2026-12-03"
confidence: "unverified"
responsibility: "provider-managed"
docs_url: "https://learn.microsoft.com/en-us/azure/security/fundamentals/encryption-overview"
docs_title: "Azure encryption overview | Microsoft Learn"
how_to_check: "Assess the internal service protocol separately from link encryption."
---

Assess the internal service protocol separately from link encryption.
