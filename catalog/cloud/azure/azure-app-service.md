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
statement_hosts:
  - "learn.microsoft.com"
statements:
  - url: "https://azure.github.io/AppService/2026/12/02/app-service-end-to-end-tls-basic-tier.html"
    title: "End-to-end TLS encryption on Basic and Standard App Service plans"
    publisher: "Microsoft Azure"
    published: "2026-12-02"
    accessed: "2026-12-03"
    kind: "status"
    quote: "App Service recently began rolling out hybrid post-quantum TLS key exchange for inbound connections."
  - url: "https://azure.github.io/AppService/2026/11/09/post-quantum-tls-app-service-azure-functions.html"
    title: "Preparing Azure App Service and Azure Functions TLS for post-quantum cryptography"
    publisher: "Microsoft Azure"
    published: "2026-11-09"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "Azure App Service and Azure Functions are beginning a phased rollout of support for the TLS 1.3 hybrid key exchange group X25519MLKEM768."
  - url: "https://learn.microsoft.com/en-us/azure/app-service/overview-tls"
    title: "What Is TLS/SSL in Azure App Service? - Azure App Service"
    publisher: "Microsoft Azure"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "When both the TLS 1.3 client and App Service front end support the group, they negotiate it automatically."
---

Check the handshake for the specific app during the phased rollout.

## Official statements

- [End-to-end TLS encryption on Basic and Standard App Service plans](<https://azure.github.io/AppService/2026/12/02/app-service-end-to-end-tls-basic-tier.html>) · 2026-12-02
- [Preparing Azure App Service and Azure Functions TLS for post-quantum cryptography](<https://azure.github.io/AppService/2026/11/09/post-quantum-tls-app-service-azure-functions.html>) · 2026-11-09
- [What Is TLS/SSL in Azure App Service? - Azure App Service](<https://learn.microsoft.com/en-us/azure/app-service/overview-tls>) · read 2026-12-03
