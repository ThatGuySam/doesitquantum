---
schema_version: 3
description: "Bash provides the GNU command shell for interactive use and shell scripts."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/bash/content.md
latest_known_version: latest@sha256:043b0a6d74d898e87d0d71b385d509d118efd291df5b549e392fb57fec94672a
latest_known_version_source: https://registry-1.docker.io/v2/library/bash/manifests/sha256:043b0a6d74d898e87d0d71b385d509d118efd291df5b549e392fb57fec94672a
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/bash
id: bash
name: bash (Docker image)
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
upstream_url: https://hub.docker.com/_/bash
dependencies:
  - target: docker-images/alpine
    constraint: "3.25"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/tianon/docker-bash/75d2f311769db440fb27216d2f779825c46c4e87/5.3/Dockerfile
  - target: os/alpine
    constraint: "3.25"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/alpine
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The distribution image or shell supplies a root filesystem or tools. Installed applications select their TLS backend. [Workload evidence](https://raw.githubusercontent.com/tianon/docker-bash/75d2f311769db440fb27216d2f779825c46c4e87/5.3/Dockerfile). The [distribution package index](https://pkgs.alpinelinux.org/package/v3.25/main/x86_64/libssl3) lists `3.5.10-r0`. The installed patch version needs a digest-matched package inventory.
