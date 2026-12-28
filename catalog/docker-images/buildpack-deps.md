---
schema_version: 3
description: "The buildpack-deps image supplies development headers for packages such as Ruby gems and Python modules."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/buildpack-deps/content.md
latest_known_version: latest@sha256:12b4d0a69e0002629fb1cafcbee44d46724901150c1c48730c80a7c3fc301032
latest_known_version_source: https://hub.docker.com/v2/repositories/library/buildpack-deps/tags/latest
latest_known_version_checked: 2026-12-26
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/buildpack-deps
id: buildpack-deps
name: buildpack-deps (Docker image)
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
upstream_url: https://hub.docker.com/_/buildpack-deps
dependencies:
  - target: os/debian
    constraint: trixie
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
statement_hosts:
  - hub.docker.com
statements:
  - url: https://hub.docker.com/v2/repositories/library/buildpack-deps/tags/latest
    title: Linux/amd64 digest for buildpack-deps latest
    publisher: Docker Hub
    kind: status
    published: null
    accessed: 2026-12-26
    quote: "\"architecture\":\"amd64\",\"features\":\"\",\"variant\":null,\"digest\":\"sha256:12b4d0a69e0002629fb1cafcbee44d46724901150c1c48730c80a7c3fc301032\",\"os\":\"linux\""
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The distribution image or shell supplies a root filesystem or tools. Installed applications select their TLS backend. [Workload evidence](https://raw.githubusercontent.com/docker-library/buildpack-deps/5b1345eb26cb329b18b37ccd860f567f6eb9fa54/debian/trixie/Dockerfile). The [distribution package index](https://packages.debian.org/trixie/amd64/libssl3t64) lists `3.5.10-1~deb13u1`. The installed patch version needs a digest-matched package inventory.

## Official statements

- [Linux/amd64 digest for buildpack-deps latest](<https://hub.docker.com/v2/repositories/library/buildpack-deps/tags/latest>) · read 2026-12-26
