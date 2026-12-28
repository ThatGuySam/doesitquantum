---
schema_version: 3
description: "PyPy runs Python programs with a just-in-time compiler."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/pypy/content.md
latest_known_version: latest@sha256:3cb5249cc7347b6394ee4c9b3b3808e9a1534fdb4e007e393b42fcae5421634a
latest_known_version_source: https://registry-1.docker.io/v2/library/pypy/manifests/sha256:3cb5249cc7347b6394ee4c9b3b3808e9a1534fdb4e007e393b42fcae5421634a
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/pypy
id: pypy
name: pypy (Docker image)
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
upstream_url: https://hub.docker.com/_/pypy
dependencies:
  - target: docker-images/buildpack-deps
    constraint: trixie
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/pypy/7f50f551e84015bc2c26560e651409828be43e20/3.12/trixie/Dockerfile
  - target: os/debian
    constraint: trixie
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/pypy/7f50f551e84015bc2c26560e651409828be43e20/3.12/trixie/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The recipe builds the _ssl extension on buildpack-deps with libssl-dev available. [Workload evidence](https://raw.githubusercontent.com/docker-library/pypy/7f50f551e84015bc2c26560e651409828be43e20/3.12/trixie/Dockerfile). The [distribution package index](https://packages.debian.org/trixie/amd64/libssl3t64) lists `3.5.10-1~deb13u1`. The installed patch version needs a digest-matched package inventory.
