---
schema_version: 1
id: "gcp-origin"
name: "Load balancer to backend TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Google Cloud"
parent: "gcp"
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls"
      title: "Post-quantum TLS | Cloud Load Balancing | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "Post-quantum key exchange is supported only for frontend TLS connections"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Record the backend connection separately from the load-balancer frontend."
last_verified: "2026-12-03"
confidence: "primary"
---

Record the backend connection separately from the load-balancer frontend.
