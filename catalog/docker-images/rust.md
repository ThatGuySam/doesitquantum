---
schema_version: 3
description: "The Rust image provides Cargo and the compiler for building Rust applications."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/rust/content.md
latest_known_version: latest@sha256:0571742fdbe2bffe2064dbbcad9475471b77777589ea7d45f06a54670c96faa0
latest_known_version_source: https://registry-1.docker.io/v2/library/rust/manifests/sha256:0571742fdbe2bffe2064dbbcad9475471b77777589ea7d45f06a54670c96faa0
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/rust
id: rust
name: rust (Docker image)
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
upstream_url: https://hub.docker.com/_/rust
dependencies:
  - target: docker-images/buildpack-deps
    constraint: trixie
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/rust-lang/docker-rust/628f444a067a4b097a8a1e720652bf3d0b5b22c5/stable/trixie/Dockerfile
  - target: os/debian
    constraint: trixie
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

Rust does not define a standard-library TLS implementation. For Cargo, rustup and built applications, TLS depends on the binary and its selected backend. [Workload evidence](https://raw.githubusercontent.com/rust-lang/docker-rust/628f444a067a4b097a8a1e720652bf3d0b5b22c5/stable/trixie/Dockerfile). The [distribution package index](https://packages.debian.org/trixie/amd64/libssl3t64) lists `3.5.10-1~deb13u1`. The installed patch version needs a digest-matched package inventory.
