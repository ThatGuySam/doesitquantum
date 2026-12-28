---
schema_version: 3
description: "Arch Linux provides a lightweight Linux base that users can customize."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/archlinux/content.md
latest_known_version: latest@sha256:0324bd70c1c4b19f8fbaf4e3e288445ca85fda2b511567e8696e6c395e6c6917
latest_known_version_source: https://registry-1.docker.io/v2/library/archlinux/manifests/sha256:0324bd70c1c4b19f8fbaf4e3e288445ca85fda2b511567e8696e6c395e6c6917
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/archlinux
id: archlinux
name: archlinux (Docker image)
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
upstream_url: https://hub.docker.com/_/archlinux
dependencies:
  - target: os/archlinux
    constraint: rolling
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/archlinux
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The distribution image or shell supplies a root filesystem or tools. Installed applications select their TLS backend. [Workload evidence](https://gitlab.archlinux.org/archlinux/archlinux-docker/-/raw/dd17544101a63ec0d4cf6542442b8cd601f60585/Dockerfile.base). The [distribution package index](https://archlinux.org/packages/core/x86_64/openssl/) lists `4.1.1-1`. The installed patch version needs a digest-matched package inventory.
