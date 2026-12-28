---
schema_version: 3
description: "Azure App Service can run Java applications in a Linux container."
description_source: https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/ca7acaf25d77328ebd434c1cf4369708095caddf/articles/app-service/configure-language-java-deploy-run.md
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
id: azure-app-service-java
name: Azure App Service Java Linux run (Docker image)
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
summary: Azure App Service Java Linux run. App Service selects a managed Linux image for the configured runtime route. Public Java registry examples cover only selected stacks. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-15
confidence: unverified
upstream_url: https://learn.microsoft.com/en-us/azure/app-service/configure-language-java-deploy-run
dependencies:
  - target: runtime/java
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://learn.microsoft.com/en-us/azure/app-service/configure-language-java-deploy-run
---

Azure App Service Java Linux run. App Service selects a managed Linux image for the configured runtime route. Public Java registry examples cover only selected stacks. Default post-quantum TLS is undetermined for the workload.

Image or stack `mcr.microsoft.com/azure-app-service/java:<stack version>`. Java TLS through JSSE normally uses the Java provider. Java images may also contain system OpenSSL for native programs. App Service applies managed runtime patches. Moving to a different major line is a configuration change.

System crypto evidence. OpenSSL (hosted image package inventory unpublished).

Microsoft’s [App Service Java guide](https://learn.microsoft.com/en-us/azure/app-service/configure-language-java-deploy-run), accessed 2026-12-15, states “The built-in Java images are based on the Alpine Linux operating system.”

Platform entry [`cloud/azure-app-service`](https://doesitquantum.com/cloud/azure-app-service/).

Sources [azure-java-app](https://learn.microsoft.com/en-us/azure/app-service/configure-language-java-deploy-run), [azure-appsvc-builtin](https://learn.microsoft.com/en-us/azure/app-service/quickstart-custom-container?pivots=platform-linux), [azure-patch](https://learn.microsoft.com/en-us/azure/app-service/overview-patch-os-runtime), [java-tls](https://docs.oracle.com/en/java/javase/25/security/java-secure-socket-extension-jsse-reference-guide.html).
