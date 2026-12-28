---
schema_version: 3
description: "Eclipse Temurin packages OpenJDK binaries for Java applications."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/eclipse-temurin/content.md
latest_known_version: latest@sha256:9732b1c9dff273bc6957727651d8ec17d8d9fd961d774539c54f5f67b0a54db6
latest_known_version_source: https://hub.docker.com/v2/repositories/library/eclipse-temurin/tags/latest
latest_known_version_checked: 2026-12-19
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/eclipse-temurin
id: eclipse-temurin
name: eclipse-temurin (Docker image)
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
last_verified: 2026-12-19
confidence: unverified
upstream_url: https://hub.docker.com/_/eclipse-temurin
dependencies:
  - target: docker-images/ubuntu
    constraint: "26.04"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/adoptium/containers/717fd25f8e0008b474f813353a9608ff01ad64ea/25/jdk/ubuntu/resolute/Dockerfile
  - target: os/ubuntu
    constraint: "26.04"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/ubuntu
  - target: runtime/java
    constraint: jdk-25.0.5.1+2
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/adoptium/containers/717fd25f8e0008b474f813353a9608ff01ad64ea/25/jdk/ubuntu/resolute/Dockerfile
statement_hosts:
  - hub.docker.com
statements:
  - url: https://hub.docker.com/v2/repositories/library/eclipse-temurin/tags/latest
    title: Linux/amd64 digest for eclipse-temurin latest
    publisher: Docker Hub
    kind: status
    published: null
    accessed: 2026-12-19
    quote: "\"architecture\":\"amd64\",\"features\":\"\",\"variant\":null,\"digest\":\"sha256:9732b1c9dff273bc6957727651d8ec17d8d9fd961d774539c54f5f67b0a54db6\",\"os\":\"linux\""
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The JDK or JRE provides JSSE and JCA. Application-specific provider overrides are unknown. [Workload evidence](https://raw.githubusercontent.com/adoptium/containers/717fd25f8e0008b474f813353a9608ff01ad64ea/25/jdk/ubuntu/resolute/Dockerfile). The [distribution package index](https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedBinaries&binary_name=libssl3t64&exact_match=true&status=Published&distro_arch_series=https%3A%2F%2Fapi.launchpad.net%2F1.0%2Fubuntu%2Fresolute%2Famd64&ws.size=10) lists `3.5.5-1ubuntu3.8`. The installed patch version needs a digest-matched package inventory.

## Official statements

- [Linux/amd64 digest for eclipse-temurin latest](<https://hub.docker.com/v2/repositories/library/eclipse-temurin/tags/latest>) · read 2026-12-19
