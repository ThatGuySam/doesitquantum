---
schema_version: 3
description: "The httpd image runs Apache HTTP Server to serve web content."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/httpd/content.md
latest_known_version: latest@sha256:2b01acd4a9fd067b35b1afee5f92ab814d17ef0bd772ce617f9dee79adb93b0b
latest_known_version_source: https://registry-1.docker.io/v2/library/httpd/manifests/sha256:2b01acd4a9fd067b35b1afee5f92ab814d17ef0bd772ce617f9dee79adb93b0b
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/httpd
id: httpd
name: httpd (Docker image)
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
upstream_url: https://hub.docker.com/_/httpd
dependencies:
  - target: docker-images/debian
    constraint: trixie-slim
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/httpd/bffe3f9c7ceba2ea1ea5af716e7a559eb7d3599e/2.4/Dockerfile
  - target: os/debian
    constraint: trixie
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/httpd/bffe3f9c7ceba2ea1ea5af716e7a559eb7d3599e/2.4/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The source build installs Debian libssl-dev and uses ldd to retain runtime packages. [Workload evidence](https://raw.githubusercontent.com/docker-library/httpd/bffe3f9c7ceba2ea1ea5af716e7a559eb7d3599e/2.4/Dockerfile). The [distribution package index](https://packages.debian.org/trixie/amd64/libssl3t64) lists `3.5.10-1~deb13u1`. The installed patch version needs a digest-matched package inventory.
