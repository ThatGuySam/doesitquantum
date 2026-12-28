---
schema_version: 3
description: "The PHP image runs PHP scripts for web applications and general programming tasks."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/php/content.md
latest_known_version: latest@sha256:a9a1f010ff8aa612c25a4ac68bd39d395273b4a6607ffc016c813974673e945d
latest_known_version_source: https://hub.docker.com/v2/repositories/library/php/tags/latest
latest_known_version_checked: 2026-12-19
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/php
id: php
name: php (Docker image)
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
upstream_url: https://hub.docker.com/_/php
dependencies:
  - target: docker-images/debian
    constraint: trixie-slim
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/php/2e2631b4be576f69de4b390f3d168a06580231cc/8.6/trixie/cli/Dockerfile
  - target: os/debian
    constraint: trixie
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/php/2e2631b4be576f69de4b390f3d168a06580231cc/8.6/trixie/cli/Dockerfile
statement_hosts:
  - hub.docker.com
statements:
  - url: https://hub.docker.com/v2/repositories/library/php/tags/latest
    title: Linux/amd64 digest for php latest
    publisher: Docker Hub
    kind: status
    published: null
    accessed: 2026-12-19
    quote: "\"architecture\":\"amd64\",\"features\":\"\",\"variant\":null,\"digest\":\"sha256:a9a1f010ff8aa612c25a4ac68bd39d395273b4a6607ffc016c813974673e945d\",\"os\":\"linux\""
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The PHP source build enables OpenSSL and derives shared-library dependencies. [Workload evidence](https://raw.githubusercontent.com/docker-library/php/2e2631b4be576f69de4b390f3d168a06580231cc/8.6/trixie/cli/Dockerfile). The [distribution package index](https://packages.debian.org/trixie/amd64/libssl3t64) lists `3.5.10-1~deb13u1`. The installed patch version needs a digest-matched package inventory.

## Official statements

- [Linux/amd64 digest for php latest](<https://hub.docker.com/v2/repositories/library/php/tags/latest>) · read 2026-12-19
