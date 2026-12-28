---
schema_version: 3
description: "The Ruby image runs programs written in the Ruby programming language."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/ruby/content.md
latest_known_version: latest@sha256:6bd28cde10af820706f11ae72cd0c7ff4574c4ff8fbe99984cd90820a5221487
latest_known_version_source: https://registry-1.docker.io/v2/library/ruby/manifests/sha256:6bd28cde10af820706f11ae72cd0c7ff4574c4ff8fbe99984cd90820a5221487
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/ruby
id: ruby
name: ruby (Docker image)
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
upstream_url: https://hub.docker.com/_/ruby
dependencies:
  - target: docker-images/buildpack-deps
    constraint: trixie
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/ruby/9c4fe994a013eba757c5b33eb7bf6132214ea611/4.0/trixie/Dockerfile
  - target: os/debian
    constraint: trixie
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/ruby/9c4fe994a013eba757c5b33eb7bf6132214ea611/4.0/trixie/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

Ruby builds from source on buildpack-deps with Debian libssl-dev available. [Workload evidence](https://raw.githubusercontent.com/docker-library/ruby/9c4fe994a013eba757c5b33eb7bf6132214ea611/4.0/trixie/Dockerfile). The [distribution package index](https://packages.debian.org/trixie/amd64/libssl3t64) lists `3.5.10-1~deb13u1`. The installed patch version needs a digest-matched package inventory.
