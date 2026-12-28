---
schema_version: 3
description: "Fly.io's Laravel template uses a Node.js build stage to prepare frontend assets."
description_source: https://raw.githubusercontent.com/fly-apps/dockerfile-laravel/be2e480c93fe41b68ea7ffb4a4f609a6196dbda6/resources/views/dockerfile.blade.php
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
id: fly-laravel-assets
name: Fly.io Laravel frontend asset build (Docker image)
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
summary: Fly.io Laravel frontend asset build. Fly's Laravel generator selects the Node stage when the app needs frontend assets. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://fly.io/docs/getting-started/get-started-by-framework/
dependencies:
  - target: os/debian
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/fly-apps/dockerfile-laravel/be2e480c93fe41b68ea7ffb4a4f609a6196dbda6/resources/views/dockerfile.blade.php
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/fly-apps/dockerfile-laravel/be2e480c93fe41b68ea7ffb4a4f609a6196dbda6/resources/views/dockerfile.blade.php
    phase: build
  - target: runtime/nodejs
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/fly-apps/dockerfile-laravel/be2e480c93fe41b68ea7ffb4a4f609a6196dbda6/resources/views/dockerfile.blade.php
---

Fly.io Laravel frontend asset build. Fly's Laravel generator selects the Node stage when the app needs frontend assets. Default post-quantum TLS is undetermined for the workload.

Image or stack `node:${NODE_VERSION}`. Upstream Node normally bundles OpenSSL. This stage is conditional on the generated frontend configuration. Fly writes a Dockerfile at launch. Its floating base tags can change on rebuild. Refresh literal versions in that file to move to a different tag, then redeploy.

Base OS. Debian.

Platform entry [`cloud/fly`](https://doesitquantum.com/cloud/fly/).

Sources [fly-frameworks](https://fly.io/docs/getting-started/get-started-by-framework/), [fly-laravel-resources--views--dockerfile.blade.php](https://raw.githubusercontent.com/fly-apps/dockerfile-laravel/be2e480c93fe41b68ea7ffb4a4f609a6196dbda6/resources/views/dockerfile.blade.php), [fly-builder](https://fly.io/docs/reference/builders/), [node-tls](https://github.com/nodejs/node/blob/main/BUILDING.md).
