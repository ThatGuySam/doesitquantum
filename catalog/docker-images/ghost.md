---
schema_version: 3
description: "Ghost publishes articles to a website and sends email newsletters."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/ghost/content.md
latest_known_version: latest@sha256:fd2239324aa0825d013effb08b17d5ea3cb51b4fc705cb4ed88353e4002e7ef6
latest_known_version_source: https://registry-1.docker.io/v2/library/ghost/manifests/sha256:fd2239324aa0825d013effb08b17d5ea3cb51b4fc705cb4ed88353e4002e7ef6
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/ghost
id: ghost
name: ghost (Docker image)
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
upstream_url: https://hub.docker.com/_/ghost
dependencies:
  - target: docker-images/node
    constraint: 22-bookworm-slim
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/TryGhost/docker-library-ghost/c3987c8fa0e9de82cb86097b4e464effdbaf88c3/6/bookworm/Dockerfile
  - target: os/debian
    constraint: bookworm
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
  - target: runtime/nodejs
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/TryGhost/docker-library-ghost/c3987c8fa0e9de82cb86097b4e464effdbaf88c3/6/bookworm/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The image inherits or uses Node.js (22.24.0). The exact bundled OpenSSL release is unknown from these sources. [Workload evidence](https://raw.githubusercontent.com/TryGhost/docker-library-ghost/c3987c8fa0e9de82cb86097b4e464effdbaf88c3/6/bookworm/Dockerfile). The [distribution package index](https://packages.debian.org/bookworm/amd64/libssl3) lists `3.0.22-1~deb12u2`. The installed patch version needs a digest-matched package inventory.
