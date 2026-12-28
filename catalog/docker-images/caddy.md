---
schema_version: 3
description: "Caddy serves websites and manages HTTPS automatically."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/caddy/content.md
latest_known_version: latest@sha256:fc9cbc100585871d18d4e451cca7021785c90a7006087427ae5ceb3e4efe6424
latest_known_version_source: https://registry-1.docker.io/v2/library/caddy/manifests/sha256:fc9cbc100585871d18d4e451cca7021785c90a7006087427ae5ceb3e4efe6424
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/caddy
id: caddy
name: caddy (Docker image)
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
upstream_url: https://hub.docker.com/_/caddy
dependencies:
  - target: docker-images/alpine
    constraint: "3.24"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/caddyserver/caddy-docker/d322e6686bbce5622d98a04c84fadd43b5eb8c58/2.11/alpine/Dockerfile
  - target: os/alpine
    constraint: "3.24"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/alpine
  - target: runtime/go
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/caddyserver/caddy-docker/d322e6686bbce5622d98a04c84fadd43b5eb8c58/2.11/alpine/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The recipe supplies a released Go program. The compiler version and any alternative crypto build settings are unknown from this metadata. [Workload evidence](https://raw.githubusercontent.com/caddyserver/caddy-docker/d322e6686bbce5622d98a04c84fadd43b5eb8c58/2.11/alpine/Dockerfile). The [distribution package index](https://pkgs.alpinelinux.org/package/v3.24/main/x86_64/libssl3) lists `3.5.10-r0`. The installed patch version needs a digest-matched package inventory.
