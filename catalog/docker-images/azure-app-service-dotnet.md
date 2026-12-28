---
schema_version: 3
description: "Azure App Service provides a prebuilt Linux container for running ASP.NET Core applications."
description_source: https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/ca7acaf25d77328ebd434c1cf4369708095caddf/articles/app-service/configure-language-dotnetcore.md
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
id: azure-app-service-dotnet
name: Azure App Service .NET Linux run (Docker image)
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
summary: Azure App Service .NET Linux run. App Service selects a managed Linux image for the configured runtime route. Public Java registry examples cover only selected stacks. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://learn.microsoft.com/en-us/azure/app-service/configure-language-dotnetcore
dependencies:
  - target: runtime/dotnet
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://learn.microsoft.com/en-us/azure/app-service/configure-language-dotnetcore
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://learn.microsoft.com/en-us/dotnet/standard/security/cross-platform-cryptography
---

Azure App Service .NET Linux run. App Service selects a managed Linux image for the configured runtime route. Public Java registry examples cover only selected stacks. Default post-quantum TLS is undetermined for the workload.

Image or stack `App Service built-in .NET Linux stack`. .NET on Linux uses a system OpenSSL library. The platform page does not publish the hosted image digest or package build. App Service applies managed runtime patches. Moving to a different major line is a configuration change.

System crypto evidence. OpenSSL (hosted image package inventory unpublished).

Platform entry [`cloud/azure-app-service`](https://doesitquantum.com/cloud/azure-app-service/).

Sources [azure-dotnet](https://learn.microsoft.com/en-us/azure/app-service/configure-language-dotnetcore), [azure-appsvc-builtin](https://learn.microsoft.com/en-us/azure/app-service/quickstart-custom-container?pivots=platform-linux), [azure-patch](https://learn.microsoft.com/en-us/azure/app-service/overview-patch-os-runtime), [dotnet-openssl](https://learn.microsoft.com/en-us/dotnet/standard/security/cross-platform-cryptography).
