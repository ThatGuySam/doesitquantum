---
schema_version: 3
description: "Apache Tomcat runs Java web applications and servlets."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/tomcat/content.md
latest_known_version: latest@sha256:ab47b9c25227a5367185c0425dbb405c13a4a06fc618bb6f760a2fd2b92f8326
latest_known_version_source: https://registry-1.docker.io/v2/library/tomcat/manifests/sha256:ab47b9c25227a5367185c0425dbb405c13a4a06fc618bb6f760a2fd2b92f8326
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/tomcat
id: tomcat
name: tomcat (Docker image)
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
upstream_url: https://hub.docker.com/_/tomcat
dependencies:
  - target: docker-images/eclipse-temurin
    constraint: 25-jdk-resolute
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/tomcat/052bebb24e84760dea0f6877280701c80e07151c/11.0/jdk25/temurin-resolute/Dockerfile
  - target: os/ubuntu
    constraint: "26.04"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/ubuntu
  - target: runtime/java
    constraint: jdk-25.0.5.1+2
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/tomcat/052bebb24e84760dea0f6877280701c80e07151c/11.0/jdk25/temurin-resolute/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The image ships a JDK JSSE provider and builds Tomcat Native with the distro OpenSSL development package. Connector settings determine which provider is used. [Workload evidence](https://raw.githubusercontent.com/docker-library/tomcat/052bebb24e84760dea0f6877280701c80e07151c/11.0/jdk25/temurin-resolute/Dockerfile). The [distribution package index](https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedBinaries&binary_name=libssl3t64&exact_match=true&status=Published&distro_arch_series=https%3A%2F%2Fapi.launchpad.net%2F1.0%2Fubuntu%2Fresolute%2Famd64&ws.size=10) lists `3.5.5-1ubuntu3.8`. The installed patch version needs a digest-matched package inventory.
