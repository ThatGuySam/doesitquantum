---
schema_version: 3
description: "Debian provides a Linux base made primarily from free and open-source software."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/debian/content.md
latest_known_version: latest@sha256:44d3090379a2b9c3035efbb6c4176fcd8f10c4ee8cb929b545126f6dc320b02f
latest_known_version_source: https://hub.docker.com/v2/repositories/library/debian/tags/latest
latest_known_version_checked: 2026-12-26
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/debian
id: debian
name: debian (Docker image)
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
last_verified: 2026-12-26
confidence: unverified
upstream_url: https://hub.docker.com/_/debian
dependencies:
  - target: os/debian
    constraint: trixie
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
statement_hosts:
  - hub.docker.com
statements:
  - url: https://hub.docker.com/v2/repositories/library/debian/tags/latest
    title: Linux/amd64 digest for debian latest
    publisher: Docker Hub
    kind: status
    published: null
    accessed: 2026-12-26
    quote: "\"architecture\":\"amd64\",\"features\":\"\",\"variant\":null,\"digest\":\"sha256:44d3090379a2b9c3035efbb6c4176fcd8f10c4ee8cb929b545126f6dc320b02f\",\"os\":\"linux\""
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The distribution image or shell supplies a root filesystem or tools. Installed applications select their TLS backend. [Workload evidence](https://raw.githubusercontent.com/debuerreotype/docker-debian-artifacts/487d9833dca11a746bb161bf9c7d7277a17c41b3/trixie/oci/index.json). The [distribution package index](https://packages.debian.org/trixie/amd64/libssl3t64) lists `3.5.10-1~deb13u1`. The installed patch version needs a digest-matched package inventory.

## Official statements

- [Linux/amd64 digest for debian latest](<https://hub.docker.com/v2/repositories/library/debian/tags/latest>) · read 2026-12-26
