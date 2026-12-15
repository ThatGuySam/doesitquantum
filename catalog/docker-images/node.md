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
last_verified: 2026-12-15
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

The [image recipe](https://raw.githubusercontent.com/nodejs/docker-node/b2c4882ec26580c99b471818debd76e04aac40d7/26/trixie/Dockerfile) sets `ENV NODE_VERSION=26.15.0`. The [Node.js 26.15.0 release notes](https://nodejs.org/en/blog/release/v26.15.0), accessed 2026-12-15, record “deps: update openssl to 3.5.10”. The [source version file](https://raw.githubusercontent.com/nodejs/node/v26.15.0/deps/openssl/openssl/VERSION.dat) also lists OpenSSL 3.5.10. A workload’s TLS settings and peer still determine the negotiated group.

The [Debian package index](https://packages.debian.org/trixie/amd64/libssl3t64) covers the system library separately. The installed system package version needs a digest-matched inventory.
