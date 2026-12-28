---
schema_version: 3
description: "The universal development container provides tools for several programming languages on Ubuntu."
description_source: https://raw.githubusercontent.com/devcontainers/images/dd1c9cbbc29a4331bd79e3cc25a161bee2c99867/src/universal/README.md
latest_known_version: mcr.microsoft.com/devcontainers/universal:linux
latest_known_version_source: https://docs.github.com/en/codespaces/setting-up-your-project-for-codespaces/adding-a-dev-container-configuration/introduction-to-dev-containers
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: both
aliases: []
id: github-codespaces-universal
name: GitHub Codespaces default dev container (Docker image)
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
summary: GitHub Codespaces default dev container. Codespaces selects its Universal image when the repository has no dev-container configuration. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://docs.github.com/en/codespaces/setting-up-your-project-for-codespaces/adding-a-dev-container-configuration/introduction-to-dev-containers
dependencies:
  - target: os/ubuntu
    constraint: "24.04"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/devcontainers/images/c226124883f5d237094eec3ed546b2f270fc588a/src/universal/.devcontainer/Dockerfile
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/devcontainers/images/c226124883f5d237094eec3ed546b2f270fc588a/src/universal/.devcontainer/Dockerfile
  - target: runtime/nodejs
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://github.com/devcontainers/images/tree/main/src/universal
  - target: runtime/go
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://github.com/devcontainers/images/tree/main/src/universal
---

GitHub Codespaces default dev container. Codespaces selects its Universal image when the repository has no dev-container configuration. Default post-quantum TLS is undetermined for the workload.

Image or stack `mcr.microsoft.com/devcontainers/universal:linux`. The Universal image provides multiple language toolchains. Standard upstream Node bundles OpenSSL and Go includes crypto/tls. Other tools may link Ubuntu libssl. The Dev Containers project publishes refreshed tags. A dev container rebuild uses the resolved image; an explicit configuration can pin a digest.

Base OS. Ubuntu 24.04.

System crypto evidence. OpenSSL libssl-dev (recipe declares installation). The package index lists `3.0.13-0ubuntu3.18`.

Platform entry [`cloud/github`](https://doesitquantum.com/cloud/github/).

Sources [codespaces](https://docs.github.com/en/codespaces/setting-up-your-project-for-codespaces/adding-a-dev-container-configuration/introduction-to-dev-containers), [codespaces-universal](https://github.com/devcontainers/images/tree/main/src/universal), [codespaces-src--universal--.devcontainer--Dockerfile](https://raw.githubusercontent.com/devcontainers/images/c226124883f5d237094eec3ed546b2f270fc588a/src/universal/.devcontainer/Dockerfile), [ubuntu24](https://packages.ubuntu.com/noble/libssl3t64), [node-tls](https://github.com/nodejs/node/blob/main/BUILDING.md), [go-tls](https://pkg.go.dev/crypto/tls).
