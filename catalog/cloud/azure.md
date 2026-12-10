---
schema_version: 3
description: Microsoft Azure provides cloud computing and managed services.
description_source: https://azure.microsoft.com/en-us/resources/cloud-computing-dictionary/what-is-azure
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "azure"
name: "Microsoft Azure"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Microsoft has a migration target across products and services."
  sources:
    - url: "https://www.microsoft.com/en-us/security/blog/2026/06/30/microsoft-advances-quantum-safe-security-as-the-risk-timeline-shifts/"
      title: "Accelerating the quantum-safe timeline | Microsoft Security Blog"
      published: "2026-06-30"
      accessed: "2026-12-03"
      quote: "the goal is to transition products and services to PQC by 2029"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Key Vault certificate key types are classical."
  sources:
    - url: "https://learn.microsoft.com/en-us/azure/key-vault/certificates/about-certificates"
      title: "About Azure Key Vault certificates | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "Supported key types are RSA, RSA-HSM, EC, EC-HSM, and oct."
summary: "Azure is not fully post-quantum because Front Door’s hybrid viewer TLS stops at the edge and Key Vault certificate keys remain classical."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "www.microsoft.com"
statements:
  - url: "https://www.microsoft.com/en-us/security/blog/2026/06/30/microsoft-advances-quantum-safe-security-as-the-risk-timeline-shifts/"
    title: "Accelerating the quantum-safe timeline | Microsoft Security Blog"
    publisher: "Microsoft Azure"
    published: "2026-06-30"
    accessed: "2026-12-03"
    kind: "roadmap"
    quote: "In response to these shifts, we are accelerating the Microsoft Quantum Safe Program (QSP) timeline and the goal is to transition products and services to PQC by 2029."
    target_date: "2029"
  - url: "https://www.microsoft.com/en-us/security/blog/2025/08/20/quantum-safe-security-progress-towards-next-generation-cryptography/"
    title: "Quantum-safe security: Progress towards next-generation cryptography | Microsoft Security Blog"
    publisher: "Microsoft Azure"
    published: "2025-08-20"
    accessed: "2026-12-03"
    kind: "roadmap"
    quote: "Microsoft’s roadmap aims to complete transition of its services and products by 2033"
    target_date: "2033"
headline_scope: provider-portfolio
scopes:
  - id: provider-portfolio
    label: Azure product portfolio
    operation: provider-portfolio
    plane: data
    applies_when: The provider’s cataloged products have individually assessed operations.
    roles: []
    role_coverage: unreviewed
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: docker-images/azure-container-apps-oryx-builder-bullseye
    constraint: mcr.microsoft.com/oryx/builder:debian-bullseye-20240124.1
    usage: possible
    phase: build
    source: https://learn.microsoft.com/en-us/azure/container-apps/quickstart-repo-to-cloud
    basis: declared
  - target: docker-images/azure-container-apps-oryx-builder-bookworm
    constraint: mcr.microsoft.com/oryx/builder:debian-bookworm-20240124.1
    usage: possible
    phase: build
    source: https://learn.microsoft.com/en-us/azure/container-apps/quickstart-repo-to-cloud
    basis: declared
  - target: docker-images/azure-container-apps-oryx-cli
    constraint: mcr.microsoft.com/oryx/cli:builder-debian-bullseye-20230926.1
    usage: possible
    phase: build
    source: https://raw.githubusercontent.com/Azure/container-apps-deploy-action/main/README.md
    basis: declared
---

Azure is not fully post-quantum because Front Door’s hybrid viewer TLS stops at the edge and Key Vault certificate keys remain classical.

## Default images

- GitHub Action Oryx++ bullseye build default image [`mcr.microsoft.com/oryx/builder:debian-bullseye-20240124.1`](https://doesitquantum.com/docker-images/azure-container-apps-oryx-builder-bullseye/). The deploy action tries Oryx++ for source without a Dockerfile. First candidate in the action's fallback list.
- GitHub Action Oryx++ bookworm build default image [`mcr.microsoft.com/oryx/builder:debian-bookworm-20240124.1`](https://doesitquantum.com/docker-images/azure-container-apps-oryx-builder-bookworm/). The deploy action tries Oryx++ for source without a Dockerfile. Second candidate in the action's fallback list.
- GitHub Action Oryx CLI helper default image [`mcr.microsoft.com/oryx/cli:builder-debian-bullseye-20230926.1`](https://doesitquantum.com/docker-images/azure-container-apps-oryx-cli/). The source-build action pins this helper when creating an app image through its Oryx CLI path.

## Container Apps workload image

The source-build path produces the workload image from the repository. An image-based deployment uses the image supplied by the application owner. [Azure Container Apps source deployment](https://learn.microsoft.com/en-us/azure/container-apps/quickstart-repo-to-cloud).

## Official statements

- [Accelerating the quantum-safe timeline &#124; Microsoft Security Blog](<https://www.microsoft.com/en-us/security/blog/2026/06/30/microsoft-advances-quantum-safe-security-as-the-risk-timeline-shifts/>) · 2026-06-30 · Target 2029
- [Quantum-safe security: Progress towards next-generation cryptography &#124; Microsoft Security Blog](<https://www.microsoft.com/en-us/security/blog/2025/08/20/quantum-safe-security-progress-towards-next-generation-cryptography/>) · 2025-08-20 · Target 2033
