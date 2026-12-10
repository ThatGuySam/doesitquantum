---
schema_version: 3
description: null
description_source: null
latest_known_version: latest@sha256:262f3083f4ccfb92d40438212d2a0348a68be14f9f753af5e50e0a8da3397d8e
latest_known_version_source: https://registry-1.docker.io/v2/library/php/manifests/sha256:262f3083f4ccfb92d40438212d2a0348a68be14f9f753af5e50e0a8da3397d8e
latest_known_version_checked: 2026-12-10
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
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://hub.docker.com/_/php
dependencies:
  - target: docker-images/debian
    constraint: trixie-slim
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/php/3b25f4162a9bd144d3f447d03cb8fe16c0d2c9cc/8.6/trixie/cli/Dockerfile
  - target: os/debian
    constraint: trixie
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/php/3b25f4162a9bd144d3f447d03cb8fe16c0d2c9cc/8.6/trixie/cli/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The PHP source build enables OpenSSL and derives shared-library dependencies. [Workload evidence](https://raw.githubusercontent.com/docker-library/php/3b25f4162a9bd144d3f447d03cb8fe16c0d2c9cc/8.6/trixie/cli/Dockerfile). The [distribution package index](https://packages.debian.org/trixie/amd64/libssl3t64) lists `3.5.10-1~deb13u1`. The installed patch version needs a digest-matched package inventory.
