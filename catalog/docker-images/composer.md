---
schema_version: 3
description: "Composer installs and updates the PHP libraries that a project declares."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/composer/content.md
latest_known_version: latest@sha256:c73e94fbda1133b3b6d46b19c77f6e99695438f900ae50969df12e19f0159eac
latest_known_version_source: https://registry-1.docker.io/v2/library/composer/manifests/sha256:c73e94fbda1133b3b6d46b19c77f6e99695438f900ae50969df12e19f0159eac
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/composer
id: composer
name: composer (Docker image)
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
upstream_url: https://hub.docker.com/_/composer
dependencies:
  - target: docker-images/php
    constraint: 8.5-alpine
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/composer/docker/02e6f05ae4effb867a27ea968f667c613f610249/latest/Dockerfile
  - target: os/alpine
    constraint: "3.25"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/alpine
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/composer/docker/02e6f05ae4effb867a27ea968f667c613f610249/latest/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The inherited PHP OpenSSL extension uses the distro library. The application can also choose a different backend. [Workload evidence](https://raw.githubusercontent.com/composer/docker/02e6f05ae4effb867a27ea968f667c613f610249/latest/Dockerfile). The [distribution package index](https://pkgs.alpinelinux.org/package/v3.25/main/x86_64/libssl3) lists `3.5.10-r0`. The installed patch version needs a digest-matched package inventory.
