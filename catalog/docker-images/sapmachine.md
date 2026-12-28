---
schema_version: 3
description: "SapMachine packages SAP’s build of OpenJDK for Java applications."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/sapmachine/content.md
latest_known_version: latest@sha256:ba212bd0f92158593856a18f454b0e2a70d326fb50df02b80e5df39be246e7bc
latest_known_version_source: https://registry-1.docker.io/v2/library/sapmachine/manifests/sha256:ba212bd0f92158593856a18f454b0e2a70d326fb50df02b80e5df39be246e7bc
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/sapmachine
id: sapmachine
name: sapmachine (Docker image)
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
upstream_url: https://hub.docker.com/_/sapmachine
dependencies:
  - target: docker-images/ubuntu
    constraint: "24.04"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/SAP/SapMachine-infrastructure/d035be18175ab37c5db86b23424fab81dcc1c8f9/dockerfiles/27/ubuntu/24_04/jdk/Dockerfile
  - target: os/ubuntu
    constraint: "24.04"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/ubuntu
  - target: runtime/java
    constraint: 27.0.1.1
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/SAP/SapMachine-infrastructure/d035be18175ab37c5db86b23424fab81dcc1c8f9/dockerfiles/27/ubuntu/24_04/jdk/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The JDK or JRE provides JSSE and JCA. Application-specific provider overrides are unknown. [Workload evidence](https://raw.githubusercontent.com/SAP/SapMachine-infrastructure/d035be18175ab37c5db86b23424fab81dcc1c8f9/dockerfiles/27/ubuntu/24_04/jdk/Dockerfile). The [distribution package index](https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedBinaries&binary_name=libssl3t64&exact_match=true&status=Published&distro_arch_series=https%3A%2F%2Fapi.launchpad.net%2F1.0%2Fubuntu%2Fnoble%2Famd64&ws.size=10) lists `3.0.13-0ubuntu3.18`. The installed patch version needs a digest-matched package inventory.
