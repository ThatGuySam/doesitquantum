---
schema_version: 3
description: "Apache Solr uses Lucene to provide full-text, vector and geospatial search."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/solr/content.md
latest_known_version: latest@sha256:a187b49893744f9c4b408657b3c6362c851859c93f2d021d6c3ea076be09035d
latest_known_version_source: https://registry-1.docker.io/v2/library/solr/manifests/sha256:a187b49893744f9c4b408657b3c6362c851859c93f2d021d6c3ea076be09035d
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/solr
id: solr
name: solr (Docker image)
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
upstream_url: https://hub.docker.com/_/solr
dependencies:
  - target: docker-images/eclipse-temurin
    constraint: 25-jre-noble
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/apache/solr-docker/54546d2126d4cfea7d7b6698cb86b12776cc043a/10.1/Dockerfile
  - target: os/ubuntu
    constraint: "24.04"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/ubuntu
  - target: runtime/java
    constraint: jdk-25.0.5.1+2
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/apache/solr-docker/54546d2126d4cfea7d7b6698cb86b12776cc043a/10.1/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The JDK or JRE provides JSSE and JCA. Application-specific provider overrides are unknown. [Workload evidence](https://raw.githubusercontent.com/apache/solr-docker/54546d2126d4cfea7d7b6698cb86b12776cc043a/10.1/Dockerfile). The [distribution package index](https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedBinaries&binary_name=libssl3t64&exact_match=true&status=Published&distro_arch_series=https%3A%2F%2Fapi.launchpad.net%2F1.0%2Fubuntu%2Fnoble%2Famd64&ws.size=10) lists `3.0.13-0ubuntu3.18`. The installed patch version needs a digest-matched package inventory.
