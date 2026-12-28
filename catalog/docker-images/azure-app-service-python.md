---
schema_version: 3
description: "Azure App Service runs Python applications in a Linux container."
description_source: https://raw.githubusercontent.com/MicrosoftDocs/azure-docs/ca7acaf25d77328ebd434c1cf4369708095caddf/articles/app-service/configure-language-python.md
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
id: azure-app-service-python
name: Azure App Service Python Linux run (Docker image)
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
summary: Azure App Service Python Linux run. App Service provides the built-in Linux image for the configured language and version. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-15
confidence: unverified
upstream_url: https://learn.microsoft.com/en-us/azure/app-service/configure-language-python
dependencies:
  - target: os/debian
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/microsoft/Oryx/692121e3cb6a293df1827f1ef10580c86de1bcff/images/runtime/python/template.Dockerfile
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://docs.python.org/3/library/ssl.html
  - target: runtime/python
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://learn.microsoft.com/en-us/azure/app-service/configure-language-python
---

Azure App Service Python Linux run. App Service provides the built-in Linux image for the configured language and version. Default post-quantum TLS is undetermined for the workload.

Image or stack `mcr.microsoft.com/appsvc/python:<runtime release>`. CPython ssl uses OpenSSL. The Oryx runtime recipe parameterizes the Debian flavor and Python SDK. The deployed TLS library revision is unresolved. App Service applies managed runtime patches. Moving to a different major line is a configuration change.

Base OS. Debian Debian flavor varies.

System crypto evidence. OpenSSL (related recipe only).

Microsoft’s [App Service Python guide](https://learn.microsoft.com/en-us/azure/app-service/configure-language-python), accessed 2026-12-15, states “This article provides key concepts and instructions for Python developers who use a built-in Linux container in App Service.”

Platform entry [`cloud/azure-app-service`](https://doesitquantum.com/cloud/azure-app-service/).

Sources [azure-python](https://learn.microsoft.com/en-us/azure/app-service/configure-language-python), [azure-appsvc-builtin](https://learn.microsoft.com/en-us/azure/app-service/quickstart-custom-container?pivots=platform-linux), [azure-tag-python](https://mcr.microsoft.com/v2/appsvc/python/tags/list), [azure-images--runtime--python--template.Dockerfile](https://raw.githubusercontent.com/microsoft/Oryx/692121e3cb6a293df1827f1ef10580c86de1bcff/images/runtime/python/template.Dockerfile), [python-tls](https://docs.python.org/3/library/ssl.html), [azure-patch](https://learn.microsoft.com/en-us/azure/app-service/overview-patch-os-runtime).
