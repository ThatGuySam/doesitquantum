---
schema_version: 1
id: "gcp-cli"
name: "gcloud CLI transport"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Google Cloud"
parent: "gcp"
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The interpreter can vary across installations."
  sources:
    - url: "https://docs.cloud.google.com/sdk/gcloud/reference/topic/startup"
      title: "gcloud topic startup | Google Cloud SDK | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "Python interpreter selection and environment variables."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Check the installed CLI interpreter and TLS build before treating SDK guarantees as gcloud guarantees."
last_verified: "2026-12-03"
confidence: "unverified"
responsibility: "customer-configured"
docs_url: "https://docs.cloud.google.com/sdk/gcloud/reference/topic/startup"
docs_title: "gcloud topic startup | Google Cloud SDK | Google Cloud Documentation"
how_to_check: "Check the installed CLI interpreter and TLS build before treating SDK guarantees as gcloud guarantees."
---

Check the installed CLI interpreter and TLS build before treating SDK guarantees as gcloud guarantees.
