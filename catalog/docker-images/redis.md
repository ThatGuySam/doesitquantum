---
schema_version: 3
description: "Redis provides data storage for caching, vector searches and NoSQL applications."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/redis/content.md
latest_known_version: latest@sha256:4c66dca3c1a2ef28c0f5967e7a12302740a331785af5d39450e02d024b234177
latest_known_version_source: https://registry-1.docker.io/v2/library/redis/manifests/sha256:4c66dca3c1a2ef28c0f5967e7a12302740a331785af5d39450e02d024b234177
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/redis
id: redis
name: redis (Docker image)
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
upstream_url: https://hub.docker.com/_/redis
dependencies:
  - target: docker-images/debian
    constraint: trixie-slim
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/redis/docker-library-redis/ae96fe2ac06329a341cbb410ee722c05b4061566/debian/Dockerfile
  - target: os/debian
    constraint: trixie
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/redis/docker-library-redis/ae96fe2ac06329a341cbb410ee722c05b4061566/debian/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The Redis source build enables TLS against Debian libssl-dev. [Workload evidence](https://raw.githubusercontent.com/redis/docker-library-redis/ae96fe2ac06329a341cbb410ee722c05b4061566/debian/Dockerfile). The [distribution package index](https://packages.debian.org/trixie/amd64/libssl3t64) lists `3.5.10-1~deb13u1`. The installed patch version needs a digest-matched package inventory.
