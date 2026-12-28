---
schema_version: 3
description: "Fly.io's .NET build stage publishes a release build of the app for the runtime image."
description_source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/dotnet/Dockerfile
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: build
aliases: []
id: fly-dotnet-build
name: Fly.io .NET SDK build (Docker image)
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
summary: Fly.io .NET SDK build. Fly Launch generates these stages when it detects this project and finds no application Dockerfile. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://fly.io/docs/getting-started/get-started-by-framework/
dependencies:
  - target: os/alpine
    constraint: "*"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/dotnet/Dockerfile
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/dotnet/Dockerfile
    phase: build
  - target: runtime/dotnet
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/dotnet/Dockerfile
---

Fly.io .NET SDK build. Fly Launch generates these stages when it detects this project and finds no application Dockerfile. Default post-quantum TLS is undetermined for the workload.

Image or stack `mcr.microsoft.com/dotnet/sdk:${DOTNET_SDK_VERSION}-alpine`. .NET's Linux TLS interop uses OS OpenSSL; the Alpine package version follows the SDK tag. Fly writes a Dockerfile at launch. Its floating base tags can change on rebuild. Refresh literal versions in that file to move to a different tag, then redeploy.

Base OS. Alpine.

System crypto evidence. OpenSSL (tag-dependent library).

Platform entry [`cloud/fly`](https://doesitquantum.com/cloud/fly/).

Sources [fly-frameworks](https://fly.io/docs/getting-started/get-started-by-framework/), [fly-scanner--templates--dotnet--Dockerfile](https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/dotnet/Dockerfile), [fly-builder](https://fly.io/docs/reference/builders/), [dotnet-openssl](https://learn.microsoft.com/en-us/dotnet/standard/security/cross-platform-cryptography), [fly-dotnet-base](https://learn.microsoft.com/en-us/dotnet/core/docker/container-images).
