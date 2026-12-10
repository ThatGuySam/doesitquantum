---
schema_version: 3
description: null
description_source: null
latest_known_version: latest@sha256:04666458ca48a2606243409bb1f2453fda60d525883501e2e1151ab8aa434c7c
latest_known_version_source: https://registry-1.docker.io/v2/library/amazonlinux/manifests/sha256:04666458ca48a2606243409bb1f2453fda60d525883501e2e1151ab8aa434c7c
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/amazonlinux
id: amazonlinux
name: amazonlinux (Docker image)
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
upstream_url: https://hub.docker.com/_/amazonlinux
dependencies:
  - target: os/amazonlinux
    constraint: 2023.12.20261204.0
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/amazonlinux
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The distribution image or shell supplies a root filesystem or tools. Installed applications select their TLS backend. [Workload evidence](https://raw.githubusercontent.com/amazonlinux/container-images/3972885091053ab32688531b832235cca58342fb/Dockerfile). The [distribution package index](https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.20261204.html) lists `1:3.5.8-1.amzn2023.0.5`. The installed patch version needs a digest-matched package inventory.
