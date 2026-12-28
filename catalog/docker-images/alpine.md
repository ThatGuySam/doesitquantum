---
schema_version: 3
description: "Alpine Linux uses musl and BusyBox to provide a small base for container applications."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/alpine/content.md
latest_known_version: latest@sha256:4982316723c1242097cdb63f1362899011d8f95168da8a619a774453b7d9e1c1
latest_known_version_source: https://hub.docker.com/v2/repositories/library/alpine/tags/latest
latest_known_version_checked: 2026-12-19
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/alpine
id: alpine
name: alpine (Docker image)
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
last_verified: 2026-12-19
confidence: unverified
upstream_url: https://hub.docker.com/_/alpine
dependencies:
  - target: os/alpine
    constraint: "3.25"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/alpine
statement_hosts:
  - hub.docker.com
statements:
  - url: https://hub.docker.com/v2/repositories/library/alpine/tags/latest
    title: Linux/amd64 digest for alpine latest
    publisher: Docker Hub
    kind: status
    published: null
    accessed: 2026-12-19
    quote: "\"architecture\":\"amd64\",\"features\":\"\",\"variant\":null,\"digest\":\"sha256:4982316723c1242097cdb63f1362899011d8f95168da8a619a774453b7d9e1c1\",\"os\":\"linux\""
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The distribution image or shell supplies a root filesystem or tools. Installed applications select their TLS backend. [Workload evidence](https://raw.githubusercontent.com/alpinelinux/docker-alpine/147b9428e1d7883705f06daa898840309583b54e/x86_64/Dockerfile). The [distribution package index](https://pkgs.alpinelinux.org/package/v3.25/main/x86_64/libssl3) lists `3.5.10-r0`. The installed patch version needs a digest-matched package inventory.

## Official statements

- [Linux/amd64 digest for alpine latest](<https://hub.docker.com/v2/repositories/library/alpine/tags/latest>) · read 2026-12-19
