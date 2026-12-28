---
schema_version: 3
description: "Adminer manages databases through a single PHP file."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/adminer/content.md
latest_known_version: latest@sha256:bcc79c5da106063ed1ffa7ad41c4bd823d31f2402fd3d33b31e94f278dfcdf74
latest_known_version_source: https://registry-1.docker.io/v2/library/adminer/manifests/sha256:bcc79c5da106063ed1ffa7ad41c4bd823d31f2402fd3d33b31e94f278dfcdf74
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/adminer
id: adminer
name: adminer (Docker image)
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
upstream_url: https://hub.docker.com/_/adminer
dependencies:
  - target: docker-images/php
    constraint: 8.6-alpine
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/TimWolla/docker-adminer/272d10ed1d066e82e38ad642ffc4191f87363186/6/Dockerfile
  - target: os/alpine
    constraint: "3.25"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/alpine
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/TimWolla/docker-adminer/272d10ed1d066e82e38ad642ffc4191f87363186/6/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The inherited PHP OpenSSL extension uses the distro library. The application can also choose a different backend. [Workload evidence](https://raw.githubusercontent.com/TimWolla/docker-adminer/272d10ed1d066e82e38ad642ffc4191f87363186/6/Dockerfile). The [distribution package index](https://pkgs.alpinelinux.org/package/v3.25/main/x86_64/libssl3) lists `3.5.10-r0`. The installed patch version needs a digest-matched package inventory.
