---
schema_version: 3
description: "Amazon Corretto provides an OpenJDK build with long-term support from Amazon."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/amazoncorretto/content.md
latest_known_version: latest@sha256:ffdfd298af2cf5d6b4c179e7cd393749cf3b3a133708a866934d88c59922fd79
latest_known_version_source: https://registry-1.docker.io/v2/library/amazoncorretto/manifests/sha256:ffdfd298af2cf5d6b4c179e7cd393749cf3b3a133708a866934d88c59922fd79
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/amazoncorretto
id: amazoncorretto
name: amazoncorretto (Docker image)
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
upstream_url: https://hub.docker.com/_/amazoncorretto
dependencies:
  - target: docker-images/amazonlinux
    constraint: "2023"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/corretto/corretto-docker/08587c32cf4240f931347e175fd46c8c60a4c1ce/8/jdk/al2023/Dockerfile
  - target: os/amazonlinux
    constraint: 2023.12.20261204.0
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/amazonlinux
  - target: runtime/java
    constraint: 1.8.0_514.b01-1
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/corretto/corretto-docker/08587c32cf4240f931347e175fd46c8c60a4c1ce/8/jdk/al2023/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The JDK or JRE provides JSSE and JCA. Application-specific provider overrides are unknown. [Workload evidence](https://raw.githubusercontent.com/corretto/corretto-docker/08587c32cf4240f931347e175fd46c8c60a4c1ce/8/jdk/al2023/Dockerfile). The [distribution package index](https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.20261204.html) lists `1:3.5.8-1.amzn2023.0.5`. The installed patch version needs a digest-matched package inventory.
