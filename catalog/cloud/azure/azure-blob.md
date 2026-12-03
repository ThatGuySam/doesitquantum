---
schema_version: 1
id: "azure-blob"
name: "Blob Storage endpoint TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: "azure"
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The storage TLS setting specifies a minimum version."
  sources:
    - url: "https://learn.microsoft.com/en-us/azure/storage/common/transport-layer-security-configure-minimum-version"
      title: "Enforce a Minimum Required Version of Transport Layer Security (TLS) - Azure Storage | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "Clients using the latest TLS versions automatically negotiate to use TLS 1.3 if available"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Verify the negotiated group on the actual storage account endpoint."
last_verified: "2026-12-03"
confidence: "unverified"
responsibility: "shared"
responsibility_note: "Azure operates the endpoint. The customer sets the storage account’s minimum TLS version."
docs_url: "https://learn.microsoft.com/en-us/azure/storage/common/transport-layer-security-configure-minimum-version"
docs_title: "Enforce a Minimum Required Version of Transport Layer Security (TLS) - Azure Storage | Microsoft Learn"
how_to_check: "Verify the negotiated group on the actual storage account endpoint."
---

Verify the negotiated group on the actual storage account endpoint.
