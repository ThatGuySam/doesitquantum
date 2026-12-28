---
schema_version: 3
description: "Apache Maven manages builds, reports and documentation from a project model."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/maven/content.md
latest_known_version: latest@sha256:2173548f79f3a0d9e0a9228d972f4a24d1d86294e2849c1ea1cf83caa68ffc71
latest_known_version_source: https://registry-1.docker.io/v2/library/maven/manifests/sha256:2173548f79f3a0d9e0a9228d972f4a24d1d86294e2849c1ea1cf83caa68ffc71
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/maven
id: maven
name: maven (Docker image)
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
upstream_url: https://hub.docker.com/_/maven
dependencies:
  - target: docker-images/eclipse-temurin
    constraint: 27-jdk-resolute
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/carlossg/docker-maven/bb79c7cb09589bd7ed9dc1baf317f3eb54d586e0/eclipse-temurin-27-resolute/Dockerfile
  - target: os/ubuntu
    constraint: "26.04"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/ubuntu
  - target: runtime/java
    constraint: jdk-27.0.1.1+4
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/carlossg/docker-maven/bb79c7cb09589bd7ed9dc1baf317f3eb54d586e0/eclipse-temurin-27-resolute/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The JDK or JRE provides JSSE and JCA. Application-specific provider overrides are unknown. [Workload evidence](https://raw.githubusercontent.com/carlossg/docker-maven/bb79c7cb09589bd7ed9dc1baf317f3eb54d586e0/eclipse-temurin-27-resolute/Dockerfile). The [distribution package index](https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedBinaries&binary_name=libssl3t64&exact_match=true&status=Published&distro_arch_series=https%3A%2F%2Fapi.launchpad.net%2F1.0%2Fubuntu%2Fresolute%2Famd64&ws.size=10) lists `3.5.5-1ubuntu3.8`. The installed patch version needs a digest-matched package inventory.
