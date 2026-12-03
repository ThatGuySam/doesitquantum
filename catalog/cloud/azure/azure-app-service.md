---
schema_version: 1
id: "azure-app-service"
name: "App Service and Functions inbound TLS (rollout)"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: "azure"
uses_public_key_crypto: "yes"
key_exchange:
  status: "needs-info"
  since_version: null
  algorithm: null
  note: "Automatic where deployed since November 9, 2026, with regional completion unverified."
  sources:
    - url: "https://azure.github.io/AppService/2026/11/09/post-quantum-tls-app-service-azure-functions.html"
      title: "Preparing Azure App Service and Azure Functions TLS for post-quantum cryptography - Azure App Service"
      published: "2026-11-09"
      accessed: "2026-12-03"
      quote: "beginning a phased rollout of support for the TLS 1.3 hybrid key exchange group X25519MLKEM768"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Check the handshake for the specific app during the phased rollout."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "provider-managed"
effective: "Phased rollout announced 2026-11-09"
how_to_check: "Check the negotiated TLS group for your own app. The rollout announcement does not identify every region or app."
docs_url: "https://azure.github.io/AppService/2026/11/09/post-quantum-tls-app-service-azure-functions.html"
docs_title: "Preparing Azure App Service and Azure Functions TLS for post-quantum cryptography - Azure App Service"
---

Check the handshake for the specific app during the phased rollout.
