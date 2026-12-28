---
schema_version: 3
description: "Erlang provides a language and runtime for concurrent, highly available applications."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/erlang/content.md
latest_known_version: latest@sha256:0649c06a07845789148baf80dd543e3c49c7c29e6a9cf218fa4a7a678d04a8a0
latest_known_version_source: https://registry-1.docker.io/v2/library/erlang/manifests/sha256:0649c06a07845789148baf80dd543e3c49c7c29e6a9cf218fa4a7a678d04a8a0
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/erlang
id: erlang
name: erlang (Docker image)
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
upstream_url: https://hub.docker.com/_/erlang
dependencies:
  - target: docker-images/buildpack-deps
    constraint: trixie
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/erlang/docker-erlang-otp/1705a6a384b10c1c26aa2c41fe58a103bba64e70/29/Dockerfile
  - target: os/debian
    constraint: trixie
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/erlang/docker-erlang-otp/1705a6a384b10c1c26aa2c41fe58a103bba64e70/29/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

OTP builds from source on buildpack-deps, which supplies libssl-dev. OTP ssl uses the crypto application backed by system OpenSSL. [Workload evidence](https://raw.githubusercontent.com/erlang/docker-erlang-otp/1705a6a384b10c1c26aa2c41fe58a103bba64e70/29/Dockerfile). The [distribution package index](https://packages.debian.org/trixie/amd64/libssl3t64) lists `3.5.10-1~deb13u1`. The installed patch version needs a digest-matched package inventory.
