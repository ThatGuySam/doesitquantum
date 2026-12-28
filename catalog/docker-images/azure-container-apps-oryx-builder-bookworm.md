---
schema_version: 3
description: "The Azure Container Apps deployment action can build apps with the Debian Bookworm Oryx builder."
description_source: https://raw.githubusercontent.com/Azure/container-apps-deploy-action/d1726532651565ad15dd891e84d66d193e3eba41/src/ContainerAppHelper.ts
latest_known_version: mcr.microsoft.com/oryx/builder:debian-bookworm-20240124.1
latest_known_version_source: https://learn.microsoft.com/en-us/azure/container-apps/quickstart-repo-to-cloud
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: build
aliases: []
id: azure-container-apps-oryx-builder-bookworm
name: Azure Container Apps GitHub Action Oryx++ bookworm build (Docker image)
kind: software
ecosystem: docker-images
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Azure Container Apps GitHub Action Oryx++ bookworm build. The deploy action tries Oryx++ for source without a Dockerfile. Second candidate in the action's fallback list. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://learn.microsoft.com/en-us/azure/container-apps/quickstart-repo-to-cloud
dependencies:
  - target: os/debian
    constraint: bookworm
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/Azure/container-apps-deploy-action/main/src/ContainerAppHelper.ts
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/Azure/container-apps-deploy-action/main/src/ContainerAppHelper.ts
---

Azure Container Apps GitHub Action Oryx++ bookworm build. The deploy action tries Oryx++ for source without a Dockerfile. Second candidate in the action's fallback list. Default post-quantum TLS is undetermined for the workload.

Image or stack `mcr.microsoft.com/oryx/builder:debian-bookworm-20240124.1`. Buildpacks supply the language runtime and run image. Their selection can vary by project. The builder tag does not establish the workload's TLS provider. The action controls these fallback pins and can resolve versioned builders for a requested stack. App deployments use their built application image.

Base OS. Debian 12 (bookworm).

System crypto evidence. OpenSSL (builder tag identifies distro only).

Platform entry [`cloud/azure`](https://doesitquantum.com/cloud/azure/).

Sources [azure-aca](https://learn.microsoft.com/en-us/azure/container-apps/quickstart-repo-to-cloud), [azure-aca-action](https://raw.githubusercontent.com/Azure/container-apps-deploy-action/main/README.md), [azure-action-impl](https://raw.githubusercontent.com/Azure/container-apps-deploy-action/main/src/ContainerAppHelper.ts), [azure-oryx-cnb](https://github.com/microsoft/Oryx/tree/main/platforms).
