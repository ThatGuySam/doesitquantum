---
schema_version: 3
description: "Oryx builds applications from source for Azure App Service on Linux."
description_source: https://raw.githubusercontent.com/microsoft/Oryx/bc5857a2318e95320090f59a5c3cde0edc2e8526/doc/hosts/appservice.md
latest_known_version: mcr.microsoft.com/oryx/build:latest
latest_known_version_source: https://github.com/microsoft/Oryx
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: build
aliases: []
id: azure-app-service-oryx-build
name: Azure App Service Oryx source build (Docker image)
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
summary: Azure App Service Oryx source build. App Service source build automation invokes Oryx when enabled. This public tag is the upstream reproduction image. The hosted worker digest is unpublished. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-15
confidence: unverified
upstream_url: https://github.com/microsoft/Oryx
dependencies:
  - target: os/debian
    constraint: "*"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/microsoft/Oryx/692121e3cb6a293df1827f1ef10580c86de1bcff/images/build/Dockerfiles/full.Dockerfile
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/microsoft/Oryx/692121e3cb6a293df1827f1ef10580c86de1bcff/images/build/Dockerfiles/full.Dockerfile
---

Azure App Service Oryx source build. App Service source build automation invokes Oryx when enabled. This public tag is the upstream reproduction image. The hosted worker digest is unpublished. Default post-quantum TLS is undetermined for the workload.

Image or stack `mcr.microsoft.com/oryx/build:latest`. The Oryx image stages language SDKs, each with its own TLS linkage. No single workload TLS provider follows from the image recipe. Microsoft publishes Oryx build-image releases. App Service owns the hosted worker rollout.

Base OS. Debian flavor selected at build.

System crypto evidence. OpenSSL (published recipe lacks installed package revision).

Microsoft’s [App Service Python guide](https://learn.microsoft.com/en-us/azure/app-service/configure-language-python), accessed 2026-12-15, states “The App Service build system, called Oryx, performs the following steps when you deploy your app”

Platform entry [`cloud/azure-app-service`](https://doesitquantum.com/cloud/azure-app-service/).

Sources [azure-oryx](https://github.com/microsoft/Oryx), [azure-build-recipe](https://raw.githubusercontent.com/microsoft/Oryx/692121e3cb6a293df1827f1ef10580c86de1bcff/images/build/Dockerfiles/full.Dockerfile), [azure-python](https://learn.microsoft.com/en-us/azure/app-service/configure-language-python), [azure-node](https://learn.microsoft.com/en-us/azure/app-service/configure-language-nodejs), [azure-tag-build](https://mcr.microsoft.com/v2/oryx/build/tags/list).
