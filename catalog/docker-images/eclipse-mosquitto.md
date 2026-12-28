---
schema_version: 3
description: "Eclipse Mosquitto runs a broker for MQTT messages."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/eclipse-mosquitto/content.md
latest_known_version: latest@sha256:339bc867f81aff6a22c106563858b2b52612b38e4aa783d8a8e018202168d984
latest_known_version_source: https://registry-1.docker.io/v2/library/eclipse-mosquitto/manifests/sha256:339bc867f81aff6a22c106563858b2b52612b38e4aa783d8a8e018202168d984
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/eclipse-mosquitto
id: eclipse-mosquitto
name: eclipse-mosquitto (Docker image)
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
upstream_url: https://hub.docker.com/_/eclipse-mosquitto
dependencies:
  - target: docker-images/alpine
    constraint: "3.24"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/eclipse-mosquitto/mosquitto/32079a6019fcd80e3fb9ba99efaf03a12787a0f5/docker/2.1-alpine/Dockerfile
  - target: os/alpine
    constraint: "3.24"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/alpine
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/eclipse-mosquitto/mosquitto/32079a6019fcd80e3fb9ba99efaf03a12787a0f5/docker/2.1-alpine/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The Alpine source build installs openssl-dev. [Workload evidence](https://raw.githubusercontent.com/eclipse-mosquitto/mosquitto/32079a6019fcd80e3fb9ba99efaf03a12787a0f5/docker/2.1-alpine/Dockerfile). The [distribution package index](https://pkgs.alpinelinux.org/package/v3.24/main/x86_64/libssl3) lists `3.5.10-r0`. The installed patch version needs a digest-matched package inventory.
