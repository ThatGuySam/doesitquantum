---
schema_version: 3
description: "Traefik routes HTTP traffic to microservices as a reverse proxy and ingress controller."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/traefik/content.md
latest_known_version: latest@sha256:e1d45b296671d073a266f249c184794d4eae5cfead1abdd91ac2625725f7cc97
latest_known_version_source: https://registry-1.docker.io/v2/library/traefik/manifests/sha256:e1d45b296671d073a266f249c184794d4eae5cfead1abdd91ac2625725f7cc97
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/traefik
id: traefik
name: traefik (Docker image)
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
upstream_url: https://hub.docker.com/_/traefik
dependencies:
  - target: docker-images/alpine
    constraint: "3.24"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/traefik/traefik-library-image/91bbbd5c2b27c525a20f5163535e6dcc0db734de/v3.8/alpine/Dockerfile
  - target: os/alpine
    constraint: "3.24"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/alpine
  - target: runtime/go
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/traefik/traefik-library-image/91bbbd5c2b27c525a20f5163535e6dcc0db734de/v3.8/alpine/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The recipe supplies a released Go program. The compiler version and any alternative crypto build settings are unknown from this metadata. [Workload evidence](https://raw.githubusercontent.com/traefik/traefik-library-image/91bbbd5c2b27c525a20f5163535e6dcc0db734de/v3.8/alpine/Dockerfile). The [distribution package index](https://pkgs.alpinelinux.org/package/v3.24/main/x86_64/libssl3) lists `3.5.10-r0`. The installed patch version needs a digest-matched package inventory.
