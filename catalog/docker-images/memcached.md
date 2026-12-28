---
schema_version: 3
description: "Memcached caches data in memory across servers to reduce repeated database reads."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/memcached/content.md
latest_known_version: latest@sha256:9685b0b082a391511f5a23fce944c97f1441a4d2d361b4766f7f7f2e1cdfe657
latest_known_version_source: https://registry-1.docker.io/v2/library/memcached/manifests/sha256:9685b0b082a391511f5a23fce944c97f1441a4d2d361b4766f7f7f2e1cdfe657
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/memcached
id: memcached
name: memcached (Docker image)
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
upstream_url: https://hub.docker.com/_/memcached
dependencies:
  - target: docker-images/debian
    constraint: trixie-slim
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/memcached/f6c584ce6744cc0635f023db75c92cfc780b9fb5/1/debian/Dockerfile
  - target: os/debian
    constraint: trixie
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/memcached/f6c584ce6744cc0635f023db75c92cfc780b9fb5/1/debian/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The source build enables TLS with Debian libssl-dev and uses ldd to retain runtime packages. [Workload evidence](https://raw.githubusercontent.com/docker-library/memcached/f6c584ce6744cc0635f023db75c92cfc780b9fb5/1/debian/Dockerfile). The [distribution package index](https://packages.debian.org/trixie/amd64/libssl3t64) lists `3.5.10-1~deb13u1`. The installed patch version needs a digest-matched package inventory.
