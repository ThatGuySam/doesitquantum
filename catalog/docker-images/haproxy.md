---
schema_version: 3
description: "HAProxy distributes TCP and HTTP traffic across servers."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/haproxy/content.md
latest_known_version: latest@sha256:ccededf1eac7e02b8e8ef606e9ef36f16f6ff813c579ef7ce07621a8ce612061
latest_known_version_source: https://registry-1.docker.io/v2/library/haproxy/manifests/sha256:ccededf1eac7e02b8e8ef606e9ef36f16f6ff813c579ef7ce07621a8ce612061
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/haproxy
id: haproxy
name: haproxy (Docker image)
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
upstream_url: https://hub.docker.com/_/haproxy
dependencies:
  - target: docker-images/debian
    constraint: trixie-slim
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/haproxy/eebc49d8eae18f4a24fab2ef1fd3a0ba13316966/3.5/Dockerfile
  - target: os/debian
    constraint: trixie
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/haproxy/eebc49d8eae18f4a24fab2ef1fd3a0ba13316966/3.5/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The source build enables USE_OPENSSL and installs Debian libssl-dev. [Workload evidence](https://raw.githubusercontent.com/docker-library/haproxy/eebc49d8eae18f4a24fab2ef1fd3a0ba13316966/3.5/Dockerfile). The [distribution package index](https://packages.debian.org/trixie/amd64/libssl3t64) lists `3.5.10-1~deb13u1`. The installed patch version needs a digest-matched package inventory.
