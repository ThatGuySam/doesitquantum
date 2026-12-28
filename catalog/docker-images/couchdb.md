---
schema_version: 3
description: "Apache CouchDB stores JSON documents and replicates data between systems."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/couchdb/content.md
latest_known_version: latest@sha256:ab6a15465b006104bb3c54c59ea4250ed6534cbc15f4f4ff02c98e6188e7d2eb
latest_known_version_source: https://registry-1.docker.io/v2/library/couchdb/manifests/sha256:ab6a15465b006104bb3c54c59ea4250ed6534cbc15f4f4ff02c98e6188e7d2eb
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/couchdb
id: couchdb
name: couchdb (Docker image)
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
upstream_url: https://hub.docker.com/_/couchdb
dependencies:
  - target: docker-images/debian
    constraint: trixie-slim
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/apache/couchdb-docker/a61e7b8f4bbe5f0aa4bf1e2a53514989792b463c/3.5.3/Dockerfile
  - target: os/debian
    constraint: trixie
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/apache/couchdb-docker/a61e7b8f4bbe5f0aa4bf1e2a53514989792b463c/3.5.3/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The exact application package declares a dependency on the distro OpenSSL shared library. [Workload evidence](https://raw.githubusercontent.com/apache/couchdb-docker/a61e7b8f4bbe5f0aa4bf1e2a53514989792b463c/3.5.3/Dockerfile). The [distribution package index](https://packages.debian.org/trixie/amd64/libssl3t64) lists `3.5.10-1~deb13u1`. The installed patch version needs a digest-matched package inventory.
