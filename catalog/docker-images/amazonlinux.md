---
schema_version: 3
description: "Amazon Linux provides an operating system for applications running on AWS."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/amazonlinux/content.md
latest_known_version: latest@sha256:6d561ca72515039d28cf6ab7678f84806afa0691a9d2e6941b5dfaeeab0fe669
latest_known_version_source: https://hub.docker.com/v2/repositories/library/amazonlinux/tags/latest
latest_known_version_checked: 2027-01-02
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/amazonlinux
id: amazonlinux
name: amazonlinux (Docker image)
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
last_verified: 2027-01-02
confidence: unverified
upstream_url: https://hub.docker.com/_/amazonlinux
dependencies:
  - target: os/amazonlinux
    constraint: 2023.12.20261219.0
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/amazonlinux/container-images/edd85add217ca8a59996ff3dda69a787075f5c22/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

On 2027-01-02, [Docker Hub](https://hub.docker.com/v2/repositories/library/amazonlinux/tags/latest) listed `"digest":"sha256:6d561ca72515039d28cf6ab7678f84806afa0691a9d2e6941b5dfaeeab0fe669"` for Linux/amd64. The [versioned tag](https://hub.docker.com/v2/repositories/library/amazonlinux/tags/2023.12.20261219.0) lists the same digest. The [Amazon Linux Dockerfile](https://raw.githubusercontent.com/amazonlinux/container-images/edd85add217ca8a59996ff3dda69a787075f5c22/Dockerfile) downloads `al2023-container-2023.12.20261219.0-x86_64.tar.xz`.

Applications select their own TLS backend. The [release notes](https://docs.aws.amazon.com/linux/al2023/release-notes/relnotes-2023.12.20261219.html) describe the distribution. The installed OpenSSL patch version still needs a package inventory for this digest.
