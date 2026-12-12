---
schema_version: 3
description: Azure App Service and Azure Functions host web applications and event-driven code.
description_source: https://azure.github.io/AppService/2026/11/09/post-quantum-tls-app-service-azure-functions.html
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "azure-app-service"
name: "App Service and Functions inbound TLS (rollout)"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: "azure"
uses_public_key_crypto: "yes"
key_exchange:
  status: needs-info
  since_version: null
  algorithm: X25519MLKEM768
  note: Compatible TLS 1.3 clients negotiate X25519MLKEM768 automatically on upgraded App Service front ends in public Azure. The December 2 rollout update gives no completion date or regional coverage. A fleet-wide default for the public App Service and Functions scope remains unconfirmed.
  sources:
    - url: https://learn.microsoft.com/en-us/azure/app-service/overview-tls
      title: What Is TLS/SSL in Azure App Service? - Azure App Service | Microsoft Learn
      published: null
      accessed: 2026-12-11
      quote: When both the TLS 1.3 client and App Service front end support the group, they negotiate it automatically.
    - url: https://azure.github.io/AppService/2026/12/02/app-service-end-to-end-tls-basic-tier.html
      title: End-to-end TLS encryption on Basic and Standard App Service plans - Azure App Service
      published: null
      accessed: 2026-12-11
      quote: App Service recently began rolling out hybrid post-quantum TLS key exchange for inbound connections.
    - url: https://learn.microsoft.com/en-us/azure/azure-functions/security-concepts
      title: Securing Azure Functions
      published: null
      accessed: 2026-12-03
      quote: Clients that support TLS 1.3 and the hybrid group can negotiate it automatically
signatures:
  status: not-pq
  since_version: null
  algorithm: null
  note: Microsoft explicitly describes the inbound hybrid upgrade as key exchange only, with existing certificate signing requirements. The upgrade does not provide post-quantum certificate authentication.
  sources:
    - url: https://learn.microsoft.com/en-us/azure/app-service/configure-ssl-certificate
      title: Install a TLS/SSL Certificate for Your App - Azure App Service | Microsoft Learn
      published: null
      accessed: 2026-12-11
      quote: It doesn't introduce post-quantum certificate signatures or require a post-quantum certificate.
summary: "Compatible TLS 1.3 clients negotiate a hybrid with supporting public Azure front ends. Check the specific App Service hostname during rollout."
last_verified: 2026-12-11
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
headline_scope: tls-leg
scope_sources:
  - id: tls-policy-1
    url: https://learn.microsoft.com/en-us/azure/app-service/overview-tls
    title: TLS in Azure App Service
    quote: When both the TLS 1.3 client and App Service front end support the group, they negotiate it automatically.
    published: null
    accessed: 2026-12-03
  - id: tls-policy-2
    url: https://learn.microsoft.com/en-us/azure/azure-functions/security-concepts
    title: Securing Azure Functions
    quote: Clients that support TLS 1.3 and the hybrid group can negotiate it automatically
    published: null
    accessed: 2026-12-03
  - url: https://learn.microsoft.com/en-us/azure/app-service/overview-tls
    title: What Is TLS/SSL in Azure App Service? - Azure App Service | Microsoft Learn
    published: null
    accessed: 2026-12-11
    quote: When both the TLS 1.3 client and App Service front end support the group, they negotiate it automatically.
    id: search-gap-key-exchange-1
  - url: https://azure.github.io/AppService/2026/12/02/app-service-end-to-end-tls-basic-tier.html
    title: End-to-end TLS encryption on Basic and Standard App Service plans - Azure App Service
    published: null
    accessed: 2026-12-11
    quote: App Service recently began rolling out hybrid post-quantum TLS key exchange for inbound connections.
    id: search-gap-key-exchange-2
  - url: https://learn.microsoft.com/en-us/azure/app-service/configure-ssl-certificate
    title: Install a TLS/SSL Certificate for Your App - Azure App Service | Microsoft Learn
    published: null
    accessed: 2026-12-11
    quote: It doesn't introduce post-quantum certificate signatures or require a post-quantum certificate.
    id: search-gap-signatures-1
scopes:
  - id: tls-leg
    label: App Service inbound TLS
    operation: tls
    plane: data
    applies_when: A public Azure App Service or Functions front end during the hybrid TLS rollout.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - tls-policy-1
      - tls-policy-2
    claims:
      - role: server
        capability: key_exchange
        status: needs-info
        note: Compatible TLS 1.3 clients negotiate X25519MLKEM768 automatically on upgraded App Service front ends in public Azure. The December 2 rollout update gives no completion date or regional coverage. A fleet-wide default for the public App Service and Functions scope remains unconfirmed.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - search-gap-key-exchange-1
          - search-gap-key-exchange-2
      - role: server
        capability: signatures
        status: not-pq
        note: Microsoft explicitly describes the inbound hybrid upgrade as key exchange only, with existing certificate signing requirements. The upgrade does not provide post-quantum certificate authentication.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-gap-signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: docker-images/azure-app-service-oryx-build
    constraint: mcr.microsoft.com/oryx/build:latest
    usage: possible
    phase: build
    source: https://github.com/microsoft/Oryx
    basis: declared
  - target: docker-images/azure-app-service-node
    constraint: mcr.microsoft.com/appsvc/node:<runtime release>
    usage: possible
    phase: runtime
    source: https://learn.microsoft.com/en-us/azure/app-service/configure-language-nodejs
    basis: declared
  - target: docker-images/azure-app-service-python
    constraint: mcr.microsoft.com/appsvc/python:<runtime release>
    usage: possible
    phase: runtime
    source: https://learn.microsoft.com/en-us/azure/app-service/containers/how-to-configure-python
    basis: declared
  - target: docker-images/azure-app-service-dotnet
    constraint: App Service built-in .NET Linux stack
    usage: possible
    phase: runtime
    source: https://learn.microsoft.com/en-us/azure/app-service/configure-language-dotnetcore
    basis: declared
  - target: docker-images/azure-app-service-java
    constraint: mcr.microsoft.com/azure-app-service/java:<stack version>
    usage: possible
    phase: runtime
    source: https://learn.microsoft.com/en-us/azure/app-service/configure-language-java
    basis: declared
  - target: docker-images/azure-app-service-php
    constraint: App Service built-in PHP Linux stack
    usage: possible
    phase: runtime
    source: https://learn.microsoft.com/en-us/azure/app-service/configure-language-php
    basis: declared
---

Compatible TLS 1.3 clients negotiate a hybrid with supporting public Azure front ends. Check the specific App Service hostname during rollout.

## Default images

- Oryx source build default image [`mcr.microsoft.com/oryx/build:latest`](https://doesitquantum.com/docker-images/azure-app-service-oryx-build/). App Service source build automation invokes Oryx when enabled. This public tag is the upstream reproduction image. The hosted worker digest is unpublished.
- Node.js Linux run default image [`mcr.microsoft.com/appsvc/node:<runtime release>`](https://doesitquantum.com/docker-images/azure-app-service-node/). App Service provides the built-in Linux image for the configured language and version.
- Python Linux run default image [`mcr.microsoft.com/appsvc/python:<runtime release>`](https://doesitquantum.com/docker-images/azure-app-service-python/). App Service provides the built-in Linux image for the configured language and version.
- .NET Linux run default image [`App Service built-in .NET Linux stack`](https://doesitquantum.com/docker-images/azure-app-service-dotnet/). App Service selects a managed Linux image for the configured runtime route. Public Java registry examples cover only selected stacks.
- Java Linux run default image [`mcr.microsoft.com/azure-app-service/java:<stack version>`](https://doesitquantum.com/docker-images/azure-app-service-java/). App Service selects a managed Linux image for the configured runtime route. Public Java registry examples cover only selected stacks.
- PHP Linux run default image [`App Service built-in PHP Linux stack`](https://doesitquantum.com/docker-images/azure-app-service-php/). App Service selects a managed Linux image for the configured runtime route. Public Java registry examples cover only selected stacks.

## Official statements

- [End-to-end TLS encryption on Basic and Standard App Service plans](<https://azure.github.io/AppService/2026/12/02/app-service-end-to-end-tls-basic-tier.html>) · 2026-12-02
- [Preparing Azure App Service and Azure Functions TLS for post-quantum cryptography](<https://azure.github.io/AppService/2026/11/09/post-quantum-tls-app-service-azure-functions.html>) · 2026-11-09
- [What Is TLS/SSL in Azure App Service? - Azure App Service](<https://learn.microsoft.com/en-us/azure/app-service/overview-tls>) · read 2026-12-03
