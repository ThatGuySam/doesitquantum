---
schema_version: 3
description: "Telegraf collects and processes metrics before writing them to a destination."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/telegraf/content.md
latest_known_version: latest@sha256:deb468edbd62e73eff3953115d5896d4edaa80df12b0ca5637b0c776886ebac1
latest_known_version_source: https://registry-1.docker.io/v2/library/telegraf/manifests/sha256:deb468edbd62e73eff3953115d5896d4edaa80df12b0ca5637b0c776886ebac1
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/telegraf
id: telegraf
name: telegraf (Docker image)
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
upstream_url: https://hub.docker.com/_/telegraf
dependencies:
  - target: docker-images/buildpack-deps
    constraint: bookworm-curl
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/influxdata/influxdata-docker/2c1cbf719472aa46f4b2a430949564b73c184dec/telegraf/1.40/Dockerfile
  - target: os/debian
    constraint: bookworm
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
  - target: runtime/go
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/influxdata/influxdata-docker/2c1cbf719472aa46f4b2a430949564b73c184dec/telegraf/1.40/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The recipe supplies a released Go program. The compiler version and any alternative crypto build settings are unknown from this metadata. [Workload evidence](https://raw.githubusercontent.com/influxdata/influxdata-docker/2c1cbf719472aa46f4b2a430949564b73c184dec/telegraf/1.40/Dockerfile). The [distribution package index](https://packages.debian.org/bookworm/amd64/libssl3) lists `3.0.22-1~deb12u2`. The installed patch version needs a digest-matched package inventory.
