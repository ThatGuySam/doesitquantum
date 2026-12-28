---
schema_version: 3
description: "The Perl image runs programs written in the Perl scripting language."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/perl/content.md
latest_known_version: latest@sha256:df6a5c0befeb27e09f61db1291869c65ca65dfa3950abdc0db1f0ee3a0158a3f
latest_known_version_source: https://registry-1.docker.io/v2/library/perl/manifests/sha256:df6a5c0befeb27e09f61db1291869c65ca65dfa3950abdc0db1f0ee3a0158a3f
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/perl
id: perl
name: perl (Docker image)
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
upstream_url: https://hub.docker.com/_/perl
dependencies:
  - target: docker-images/buildpack-deps
    constraint: trixie
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/perl/docker-perl/377256c7921a4571a228cf82462fc068c9d79d10/5.044.000-main-trixie/Dockerfile
  - target: os/debian
    constraint: trixie
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/perl/docker-perl/377256c7921a4571a228cf82462fc068c9d79d10/5.044.000-main-trixie/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The recipe builds Net::SSLeay and IO::Socket::SSL on buildpack-deps, which supplies libssl-dev. [Workload evidence](https://raw.githubusercontent.com/perl/docker-perl/377256c7921a4571a228cf82462fc068c9d79d10/5.044.000-main-trixie/Dockerfile). The [distribution package index](https://packages.debian.org/trixie/amd64/libssl3t64) lists `3.5.10-1~deb13u1`. The installed patch version needs a digest-matched package inventory.
