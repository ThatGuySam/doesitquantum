---
schema_version: 3
description: "The Ubuntu image provides a Debian-based Linux environment for containers."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/ubuntu/content.md
latest_known_version: latest@sha256:59ece4bf6b7ecc5850550e13c2703fd252715fa4b0108bddb402651f68274c4c
latest_known_version_source: https://hub.docker.com/v2/repositories/library/ubuntu/tags/latest
latest_known_version_checked: 2026-12-18
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/ubuntu
id: ubuntu
name: ubuntu (Docker image)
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
last_verified: 2026-12-18
confidence: unverified
upstream_url: https://hub.docker.com/_/ubuntu
dependencies:
  - target: os/ubuntu
    constraint: "26.04"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/ubuntu
statement_hosts:
  - hub.docker.com
statements:
  - url: https://hub.docker.com/v2/repositories/library/ubuntu/tags/latest
    title: Linux/amd64 digest for ubuntu latest
    publisher: Docker Hub
    kind: status
    published: null
    accessed: 2026-12-18
    quote: "\"architecture\":\"amd64\",\"features\":\"\",\"variant\":null,\"digest\":\"sha256:59ece4bf6b7ecc5850550e13c2703fd252715fa4b0108bddb402651f68274c4c\",\"os\":\"linux\""
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The distribution image or shell supplies a root filesystem or tools. Installed applications select their TLS backend. [Workload evidence](https://git.launchpad.net/cloud-images/+oci/ubuntu-base/plain/oci/index.json?id=bab010eecf6392c905f5336285a328432c7f051d). The [distribution package index](https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedBinaries&binary_name=libssl3t64&exact_match=true&status=Published&distro_arch_series=https%3A%2F%2Fapi.launchpad.net%2F1.0%2Fubuntu%2Fresolute%2Famd64&ws.size=10) lists `3.5.5-1ubuntu3.8`. The installed patch version needs a digest-matched package inventory.

## Official statements

- [Linux/amd64 digest for ubuntu latest](<https://hub.docker.com/v2/repositories/library/ubuntu/tags/latest>) · read 2026-12-18
