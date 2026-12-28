---
schema_version: 3
description: "The registry image stores and distributes container images using the OCI Distribution specification."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/registry/content.md
latest_known_version: latest@sha256:d7dbad838027a9f30bac9bf39cb9be62e47b2a90173fd103e81235bc63861309
latest_known_version_source: https://registry-1.docker.io/v2/library/registry/manifests/sha256:d7dbad838027a9f30bac9bf39cb9be62e47b2a90173fd103e81235bc63861309
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/registry
id: registry
name: registry (Docker image)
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
upstream_url: https://hub.docker.com/_/registry
dependencies:
  - target: docker-images/alpine
    constraint: "3.25"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/distribution/distribution-library-image/7b2fde2b782fc7378dcdc8ee871af1f9242ec279/Dockerfile
  - target: os/alpine
    constraint: "3.25"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/alpine
  - target: runtime/go
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/distribution/distribution-library-image/7b2fde2b782fc7378dcdc8ee871af1f9242ec279/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The recipe supplies a released Go program. The compiler version and any alternative crypto build settings are unknown from this metadata. [Workload evidence](https://raw.githubusercontent.com/distribution/distribution-library-image/7b2fde2b782fc7378dcdc8ee871af1f9242ec279/Dockerfile). The [distribution package index](https://pkgs.alpinelinux.org/package/v3.25/main/x86_64/libssl3) lists `3.5.10-r0`. The installed patch version needs a digest-matched package inventory.
