---
schema_version: 3
description: "Neo4j stores and processes connected data as a graph."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/neo4j/content.md
latest_known_version: latest@sha256:2bc859927b91dd0e4d8648684efdf111811c5b1a3f1ee9c7e2eae6d45afbd28a
latest_known_version_source: https://registry-1.docker.io/v2/library/neo4j/manifests/sha256:2bc859927b91dd0e4d8648684efdf111811c5b1a3f1ee9c7e2eae6d45afbd28a
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/neo4j
id: neo4j
name: neo4j (Docker image)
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
upstream_url: https://hub.docker.com/_/neo4j
dependencies:
  - target: docker-images/debian
    constraint: trixie-slim
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/neo4j/docker-neo4j-publish/ee28cddedce0e46411e8eb0005f6d7f71415d2c7/2026.10.2/trixie/community/Dockerfile
  - target: os/debian
    constraint: trixie
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
  - target: runtime/java
    constraint: jdk-25.0.5.1+2
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/neo4j/docker-neo4j-publish/ee28cddedce0e46411e8eb0005f6d7f71415d2c7/2026.10.2/trixie/community/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The JDK or JRE provides JSSE and JCA. Application-specific provider overrides are unknown. [Workload evidence](https://raw.githubusercontent.com/neo4j/docker-neo4j-publish/ee28cddedce0e46411e8eb0005f6d7f71415d2c7/2026.10.2/trixie/community/Dockerfile). The [distribution package index](https://packages.debian.org/trixie/amd64/libssl3t64) lists `3.5.10-1~deb13u1`. The installed patch version needs a digest-matched package inventory.
