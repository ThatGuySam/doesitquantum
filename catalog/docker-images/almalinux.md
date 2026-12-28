---
schema_version: 3
description: "AlmaLinux provides a community-run enterprise Linux base for containers."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/almalinux/content.md
latest_known_version: latest@sha256:c2c2bc66b35d7c160d5f36a2fdb101a14f1ef826fe484bc71ad2a913ce8fdc03
latest_known_version_source: https://registry-1.docker.io/v2/library/almalinux/manifests/sha256:c2c2bc66b35d7c160d5f36a2fdb101a14f1ef826fe484bc71ad2a913ce8fdc03
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/almalinux
id: almalinux
name: almalinux (Docker image)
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
upstream_url: https://hub.docker.com/_/almalinux
dependencies:
  - target: os/almalinux
    constraint: "10.3"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/almalinux
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The distribution image or shell supplies a root filesystem or tools. Installed applications select their TLS backend. [Workload evidence](https://raw.githubusercontent.com/AlmaLinux/container-images/319b1c7681d3f02b3225667cc198734bc46769f0/default/amd64/Dockerfile). The [distribution package index](https://repo.almalinux.org/almalinux/10.3/BaseOS/x86_64/os/Packages/) lists `3.5.9-1.el10_3.alma.1`. The installed patch version needs a digest-matched package inventory.
