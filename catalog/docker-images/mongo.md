---
schema_version: 3
description: "MongoDB stores application data in documents that resemble JSON."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/mongo/content.md
latest_known_version: latest@sha256:d1abe5d5fdd87e8f4b69dc66cc7f969d56dc723de91cb17bb5a56ab428f06dd8
latest_known_version_source: https://registry-1.docker.io/v2/library/mongo/manifests/sha256:d1abe5d5fdd87e8f4b69dc66cc7f969d56dc723de91cb17bb5a56ab428f06dd8
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/mongo
id: mongo
name: mongo (Docker image)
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
upstream_url: https://hub.docker.com/_/mongo
dependencies:
  - target: docker-images/ubuntu
    constraint: resolute
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/mongo/81c08853947d9521436f113008e72ae9d2a481e3/9.0/Dockerfile
  - target: os/ubuntu
    constraint: "26.04"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/ubuntu
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/mongo/81c08853947d9521436f113008e72ae9d2a481e3/9.0/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The exact application package declares a dependency on the distro OpenSSL shared library. [Workload evidence](https://raw.githubusercontent.com/docker-library/mongo/81c08853947d9521436f113008e72ae9d2a481e3/9.0/Dockerfile). The [distribution package index](https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedBinaries&binary_name=libssl3t64&exact_match=true&status=Published&distro_arch_series=https%3A%2F%2Fapi.launchpad.net%2F1.0%2Fubuntu%2Fresolute%2Famd64&ws.size=10) lists `3.5.5-1ubuntu3.8`. The installed patch version needs a digest-matched package inventory.
