---
schema_version: 3
description: "Gradle automates software builds using a declarative language."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/gradle/content.md
latest_known_version: latest@sha256:259f1b1bb8f65fcbf946a07641bedf54bcc7ca79c952db86fb7318c1cdcb6fb1
latest_known_version_source: https://registry-1.docker.io/v2/library/gradle/manifests/sha256:259f1b1bb8f65fcbf946a07641bedf54bcc7ca79c952db86fb7318c1cdcb6fb1
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/gradle
id: gradle
name: gradle (Docker image)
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
upstream_url: https://hub.docker.com/_/gradle
dependencies:
  - target: docker-images/eclipse-temurin
    constraint: 25-jdk-resolute
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/gradle/docker-gradle/d8edd2ef9d6d57e7a733166a89508a971b7c2145/jdk25-resolute/Dockerfile
  - target: os/ubuntu
    constraint: "26.04"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/ubuntu
  - target: runtime/java
    constraint: jdk-25.0.5.1+2
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/gradle/docker-gradle/d8edd2ef9d6d57e7a733166a89508a971b7c2145/jdk25-resolute/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The JDK or JRE provides JSSE and JCA. Application-specific provider overrides are unknown. [Workload evidence](https://raw.githubusercontent.com/gradle/docker-gradle/d8edd2ef9d6d57e7a733166a89508a971b7c2145/jdk25-resolute/Dockerfile). The [distribution package index](https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedBinaries&binary_name=libssl3t64&exact_match=true&status=Published&distro_arch_series=https%3A%2F%2Fapi.launchpad.net%2F1.0%2Fubuntu%2Fresolute%2Famd64&ws.size=10) lists `3.5.5-1ubuntu3.8`. The installed patch version needs a digest-matched package inventory.
