---
schema_version: 3
description: null
description_source: null
latest_known_version: latest@sha256:86c78f34c538c01f3b2ee47fdb39fddf7992152d7abf9a4623884ff886731689
latest_known_version_source: https://registry-1.docker.io/v2/library/node/manifests/sha256:86c78f34c538c01f3b2ee47fdb39fddf7992152d7abf9a4623884ff886731689
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/node
id: node
name: node (Docker image)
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
upstream_url: https://hub.docker.com/_/node
dependencies:
  - target: docker-images/buildpack-deps
    constraint: trixie
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/nodejs/docker-node/b2c4882ec26580c99b471818debd76e04aac40d7/26/trixie/Dockerfile
  - target: os/debian
    constraint: trixie
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
  - target: runtime/nodejs
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/nodejs/docker-node/b2c4882ec26580c99b471818debd76e04aac40d7/26/trixie/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The image installs the Node.js release (26.15.0). The exact bundled OpenSSL release is unknown from these sources. [Workload evidence](https://raw.githubusercontent.com/nodejs/docker-node/b2c4882ec26580c99b471818debd76e04aac40d7/26/trixie/Dockerfile). The [distribution package index](https://packages.debian.org/trixie/amd64/libssl3t64) lists `3.5.10-1~deb13u1`. The installed patch version needs a digest-matched package inventory.
