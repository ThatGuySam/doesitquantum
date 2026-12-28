---
schema_version: 3
description: "Nginx serves web content, proxies requests and balances traffic."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/nginx/content.md
latest_known_version: latest@sha256:54404a4fa906bf6875627a8517696cb2d0da2292b805a16969914e577d395469
latest_known_version_source: https://registry-1.docker.io/v2/library/nginx/manifests/sha256:54404a4fa906bf6875627a8517696cb2d0da2292b805a16969914e577d395469
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/nginx
id: nginx
name: nginx (Docker image)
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
summary: Post-quantum TLS for the default Linux/amd64 image has not been verified.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://hub.docker.com/_/nginx
dependencies:
  - target: docker-images/debian
    constraint: trixie-slim
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/nginx/docker-nginx/0f97ccfcfb9b2c1947583e741d33ee2535953ffa/mainline/debian/Dockerfile
  - target: os/debian
    constraint: trixie
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/nginx/docker-nginx/0f97ccfcfb9b2c1947583e741d33ee2535953ffa/mainline/debian/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The exact application package declares a dependency on the distro OpenSSL shared library. [Workload evidence](https://raw.githubusercontent.com/nginx/docker-nginx/0f97ccfcfb9b2c1947583e741d33ee2535953ffa/mainline/debian/Dockerfile). The [distribution package index](https://packages.debian.org/trixie/amd64/libssl3t64) lists `3.5.10-1~deb13u1`. The installed patch version needs a digest-matched package inventory.
