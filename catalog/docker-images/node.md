---
schema_version: 3
description: "Node.js runs server and networking applications written in JavaScript."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/node/content.md
latest_known_version: latest@sha256:e1ad779fb36926d6b5307814faec1b3221af7e761c7c665b028be0107b6964ae
latest_known_version_source: https://registry-1.docker.io/v2/library/node/manifests/sha256:e1ad779fb36926d6b5307814faec1b3221af7e761c7c665b028be0107b6964ae
latest_known_version_checked: 2026-12-23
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
last_verified: 2026-12-23
confidence: unverified
upstream_url: https://hub.docker.com/_/node
dependencies:
  - target: docker-images/buildpack-deps
    constraint: trixie
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/nodejs/docker-node/e823c16ffcba56a3f9c8600f565803722f9283a1/26/trixie/Dockerfile
  - target: os/debian
    constraint: trixie
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
  - target: runtime/nodejs
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/nodejs/docker-node/e823c16ffcba56a3f9c8600f565803722f9283a1/26/trixie/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

On 2026-12-23, [Docker Hub](https://hub.docker.com/v2/repositories/library/node/tags/latest) listed `"digest":"sha256:e1ad779fb36926d6b5307814faec1b3221af7e761c7c665b028be0107b6964ae"` for Linux/amd64. The [26.15.1 tag](https://hub.docker.com/v2/repositories/library/node/tags/26.15.1) lists the same digest. The [image recipe](https://raw.githubusercontent.com/nodejs/docker-node/e823c16ffcba56a3f9c8600f565803722f9283a1/26/trixie/Dockerfile) sets `ENV NODE_VERSION=26.15.1`. The [Node.js source](https://raw.githubusercontent.com/nodejs/node/v26.15.1/deps/openssl/openssl/VERSION.dat) lists OpenSSL 3.5.10. A workload’s TLS settings and peer still determine the negotiated group.

The [Debian package index](https://packages.debian.org/trixie/amd64/libssl3t64) covers the system library separately. The installed system package version needs a digest-matched inventory.
