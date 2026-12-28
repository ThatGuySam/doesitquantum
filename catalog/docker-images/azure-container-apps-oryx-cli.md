---
schema_version: 3
description: "The Azure Container Apps deployment action uses the Oryx CLI image to detect an application's runtime."
description_source: https://raw.githubusercontent.com/Azure/container-apps-deploy-action/d1726532651565ad15dd891e84d66d193e3eba41/src/ContainerAppHelper.ts
latest_known_version: mcr.microsoft.com/oryx/cli:builder-debian-bullseye-20230926.1
latest_known_version_source: https://raw.githubusercontent.com/Azure/container-apps-deploy-action/main/README.md
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: build
aliases: []
id: azure-container-apps-oryx-cli
name: Azure Container Apps GitHub Action Oryx CLI helper (Docker image)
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
summary: Azure Container Apps GitHub Action Oryx CLI helper. The source-build action pins this helper when creating an app image through its Oryx CLI path. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://raw.githubusercontent.com/Azure/container-apps-deploy-action/main/README.md
dependencies:
  - target: os/debian
    constraint: bullseye
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/Azure/container-apps-deploy-action/main/src/ContainerAppHelper.ts
---

Azure Container Apps GitHub Action Oryx CLI helper. The source-build action pins this helper when creating an app image through its Oryx CLI path. Default post-quantum TLS is undetermined for the workload.

Image or stack `mcr.microsoft.com/oryx/cli:builder-debian-bullseye-20230926.1`. The helper performs the build. The app's selected base and TLS provider vary with the build path. The action owns the helper pin. An action update and new deployment can change the resulting artifact.

Base OS. Debian 11 (bullseye).

System crypto evidence. OpenSSL (tag identifies distro only).

Platform entry [`cloud/azure`](https://doesitquantum.com/cloud/azure/).

Sources [azure-aca-action](https://raw.githubusercontent.com/Azure/container-apps-deploy-action/main/README.md), [azure-action-impl](https://raw.githubusercontent.com/Azure/container-apps-deploy-action/main/src/ContainerAppHelper.ts), [azure-oryx-cnb](https://github.com/microsoft/Oryx/tree/main/platforms).
