---
schema_version: 3
description: "The Python image provides an interpreter for running Python applications."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/python/content.md
latest_known_version: latest@sha256:78fdee7f4025af531d8d25dc5712ad17d1e7db548185122a5d25b97af4178f8e
latest_known_version_source: https://registry-1.docker.io/v2/library/python/manifests/sha256:78fdee7f4025af531d8d25dc5712ad17d1e7db548185122a5d25b97af4178f8e
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/python
id: python
name: python (Docker image)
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
upstream_url: https://hub.docker.com/_/python
dependencies:
  - target: docker-images/buildpack-deps
    constraint: trixie
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/python/f1fcb08066ab2a5cddd2de42570e6e7d737d0488/3.15/trixie/Dockerfile
  - target: os/debian
    constraint: trixie
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/python/f1fcb08066ab2a5cddd2de42570e6e7d737d0488/3.15/trixie/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

CPython builds from source on buildpack-deps with Debian libssl-dev available. [Workload evidence](https://raw.githubusercontent.com/docker-library/python/f1fcb08066ab2a5cddd2de42570e6e7d737d0488/3.15/trixie/Dockerfile). The [distribution package index](https://packages.debian.org/trixie/amd64/libssl3t64) lists `3.5.10-1~deb13u1`. The installed patch version needs a digest-matched package inventory.
