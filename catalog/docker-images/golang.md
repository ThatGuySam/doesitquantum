---
schema_version: 3
description: "The Go image provides tools for building programs in Go."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/golang/content.md
latest_known_version: latest@sha256:6fe2543c0b54c17b8b2f76b53fa15c6b4136bcf5bbb2f3f142546d688ca39ae8
latest_known_version_source: https://registry-1.docker.io/v2/library/golang/manifests/sha256:6fe2543c0b54c17b8b2f76b53fa15c6b4136bcf5bbb2f3f142546d688ca39ae8
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/golang
id: golang
name: golang (Docker image)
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
upstream_url: https://hub.docker.com/_/golang
dependencies:
  - target: docker-images/buildpack-deps
    constraint: trixie-scm
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/golang/6a281cfd65917e30ce60ab1398cf98e1e661c124/1.27/trixie/Dockerfile
  - target: os/debian
    constraint: trixie
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
  - target: runtime/go
    constraint: 1.27.5
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/golang/6a281cfd65917e30ce60ab1398cf98e1e661c124/1.27/trixie/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The Go standard library provides TLS for applications that use it. [Workload evidence](https://raw.githubusercontent.com/docker-library/golang/6a281cfd65917e30ce60ab1398cf98e1e661c124/1.27/trixie/Dockerfile). The [distribution package index](https://packages.debian.org/trixie/amd64/libssl3t64) lists `3.5.10-1~deb13u1`. The installed patch version needs a digest-matched package inventory.
