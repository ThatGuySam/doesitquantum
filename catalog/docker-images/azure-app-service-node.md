---
schema_version: 3
description: "Azure App Service provides a prebuilt Linux container for running Node.js applications."
description_source: https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/ca7acaf25d77328ebd434c1cf4369708095caddf/articles/app-service/configure-language-nodejs.md
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: runtime
aliases: []
id: azure-app-service-node
name: Azure App Service Node.js Linux run (Docker image)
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
summary: Azure App Service Node.js Linux run. App Service provides the built-in Linux image for the configured language and version. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://learn.microsoft.com/en-us/azure/app-service/configure-language-nodejs
dependencies:
  - target: os/debian
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/microsoft/Oryx/692121e3cb6a293df1827f1ef10580c86de1bcff/images/runtime/node/22/bookworm.Dockerfile
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://github.com/nodejs/node/blob/main/BUILDING.md
  - target: runtime/nodejs
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://learn.microsoft.com/en-us/azure/app-service/configure-language-nodejs
---

Azure App Service Node.js Linux run. App Service provides the built-in Linux image for the configured language and version. Default post-quantum TLS is undetermined for the workload.

Image or stack `mcr.microsoft.com/appsvc/node:<runtime release>`. Upstream Node normally bundles OpenSSL. The public Oryx Bookworm recipe does not identify a hosted app's exact digest. App Service applies managed runtime patches. Moving to a different major line is a configuration change.

Base OS. Debian Bookworm in Oryx Node 22 recipe.

System crypto evidence. OpenSSL (related recipe only).

Platform entry [`cloud/azure-app-service`](https://doesitquantum.com/cloud/azure-app-service/).

Sources [azure-node](https://learn.microsoft.com/en-us/azure/app-service/configure-language-nodejs), [azure-appsvc-builtin](https://learn.microsoft.com/en-us/azure/app-service/quickstart-custom-container?pivots=platform-linux), [azure-tag-node](https://mcr.microsoft.com/v2/appsvc/node/tags/list), [azure-images--runtime--node--22--bookworm.Dockerfile](https://raw.githubusercontent.com/microsoft/Oryx/692121e3cb6a293df1827f1ef10580c86de1bcff/images/runtime/node/22/bookworm.Dockerfile), [node-tls](https://github.com/nodejs/node/blob/main/BUILDING.md), [azure-patch](https://learn.microsoft.com/en-us/azure/app-service/overview-patch-os-runtime).
