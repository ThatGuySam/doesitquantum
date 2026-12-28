---
schema_version: 3
description: "Apache Cassandra distributes a database across a cluster of servers."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/cassandra/content.md
latest_known_version: latest@sha256:382facc92234327c9b0396372e068a82e57af3ecc6bc791175abb9f21df70ac9
latest_known_version_source: https://registry-1.docker.io/v2/library/cassandra/manifests/sha256:382facc92234327c9b0396372e068a82e57af3ecc6bc791175abb9f21df70ac9
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/cassandra
id: cassandra
name: cassandra (Docker image)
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
upstream_url: https://hub.docker.com/_/cassandra
dependencies:
  - target: docker-images/debian
    constraint: trixie-slim
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/cassandra/929d3a1ab0aa656873dacdd915d8a86b85547776/5.0/Dockerfile
  - target: os/debian
    constraint: trixie
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
  - target: runtime/java
    constraint: jdk-17.0.21.1+2
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/cassandra/929d3a1ab0aa656873dacdd915d8a86b85547776/5.0/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The JDK or JRE provides JSSE and JCA. Application-specific provider overrides are unknown. [Workload evidence](https://raw.githubusercontent.com/docker-library/cassandra/929d3a1ab0aa656873dacdd915d8a86b85547776/5.0/Dockerfile). The [distribution package index](https://packages.debian.org/trixie/amd64/libssl3t64) lists `3.5.10-1~deb13u1`. The installed patch version needs a digest-matched package inventory.
