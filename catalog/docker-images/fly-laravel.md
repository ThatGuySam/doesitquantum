---
schema_version: 3
description: "Fly.io's Laravel template uses Ubuntu 22.04 as the base for its PHP runtime."
description_source: https://raw.githubusercontent.com/fly-apps/dockerfile-laravel/be2e480c93fe41b68ea7ffb4a4f609a6196dbda6/resources/views/dockerfile.blade.php
latest_known_version: ubuntu:22.04
latest_known_version_source: https://fly.io/docs/getting-started/get-started-by-framework/
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: runtime
aliases: []
id: fly-laravel
name: Fly.io Laravel PHP run (Docker image)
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
summary: Fly.io Laravel PHP run. Fly Launch generates these stages when it detects this project and finds no application Dockerfile. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://fly.io/docs/getting-started/get-started-by-framework/
dependencies:
  - target: os/ubuntu
    constraint: "22.04"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/fly-apps/dockerfile-laravel/be2e480c93fe41b68ea7ffb4a4f609a6196dbda6/resources/views/dockerfile.blade.php
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/fly-apps/dockerfile-laravel/be2e480c93fe41b68ea7ffb4a4f609a6196dbda6/resources/views/dockerfile.blade.php
    phase: runtime
  - target: runtime/php
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/fly-apps/dockerfile-laravel/be2e480c93fe41b68ea7ffb4a4f609a6196dbda6/resources/views/dockerfile.blade.php
---

Fly.io Laravel PHP run. Fly Launch generates these stages when it detects this project and finds no application Dockerfile. Default post-quantum TLS is undetermined for the workload.

Image or stack `ubuntu:22.04`. The recipe installs PHP packages. PHP's OpenSSL extension uses a linked library. This recipe uses a PHP PPA and its exact OpenSSL build was unconfirmed. Fly writes a Dockerfile at launch. Its floating base tags can change on rebuild. Refresh literal versions in that file to move to a different tag, then redeploy.

Base OS. Ubuntu 22.04.

System crypto evidence. OpenSSL (distribution candidate only). The package index lists `3.0.2-0ubuntu1.31`.

Platform entry [`cloud/fly`](https://doesitquantum.com/cloud/fly/).

Sources [fly-frameworks](https://fly.io/docs/getting-started/get-started-by-framework/), [fly-laravel-resources--views--dockerfile.blade.php](https://raw.githubusercontent.com/fly-apps/dockerfile-laravel/be2e480c93fe41b68ea7ffb4a4f609a6196dbda6/resources/views/dockerfile.blade.php), [fly-builder](https://fly.io/docs/reference/builders/), [fly-scanner--laravel.go](https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/laravel.go), [php-tls](https://www.php.net/manual/en/openssl.installation.php), [do-jammy](https://launchpad.net/ubuntu/jammy/+source/openssl).
