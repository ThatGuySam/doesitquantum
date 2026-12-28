---
schema_version: 3
description: "The mongo-express image runs a web interface for managing MongoDB."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/mongo-express/content.md
latest_known_version: latest@sha256:16ec1773958dcc4baa97c9256ef36cb537f6fa86343f4d8b2eb65e174bdd13c3
latest_known_version_source: https://registry-1.docker.io/v2/library/mongo-express/manifests/sha256:16ec1773958dcc4baa97c9256ef36cb537f6fa86343f4d8b2eb65e174bdd13c3
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/mongo-express
id: mongo-express
name: mongo-express (Docker image)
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
upstream_url: https://hub.docker.com/_/mongo-express
dependencies:
  - target: docker-images/node
    constraint: 18-alpine3.18
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/mongo-express/mongo-express-docker/403467f350d819b404f3d5150be7776217e810b7/1.0/18-alpine3.18/Dockerfile
  - target: os/alpine
    constraint: "3.18"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/mongo-express/mongo-express-docker/403467f350d819b404f3d5150be7776217e810b7/1.0/18-alpine3.18/Dockerfile
  - target: runtime/nodejs
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/mongo-express/mongo-express-docker/403467f350d819b404f3d5150be7776217e810b7/1.0/18-alpine3.18/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The image inherits or uses Node.js (18.20.3). The exact bundled OpenSSL release is unknown from these sources. [Workload evidence](https://raw.githubusercontent.com/mongo-express/mongo-express-docker/403467f350d819b404f3d5150be7776217e810b7/1.0/18-alpine3.18/Dockerfile). The [distribution package index](https://pkgs.alpinelinux.org/package/v3.18/main/x86_64/libssl3) lists `3.1.8-r0`. The installed patch version needs a digest-matched package inventory.
