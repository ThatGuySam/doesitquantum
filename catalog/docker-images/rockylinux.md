---
schema_version: 3
description: "Rocky Linux provides a community-supported distribution designed for compatibility with Red Hat Enterprise Linux."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/rockylinux/content.md
latest_known_version: latest@sha256:aec7b43ad559a9374e65e18a201a3e837a77073e4cdc514b086b3cc717488e80
latest_known_version_source: https://registry-1.docker.io/v2/library/rockylinux/manifests/sha256:aec7b43ad559a9374e65e18a201a3e837a77073e4cdc514b086b3cc717488e80
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/rockylinux
id: rockylinux
name: rockylinux (Docker image)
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
upstream_url: https://hub.docker.com/_/rockylinux
dependencies:
  - target: os/rockylinux
    constraint: "10.3"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/rockylinux
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The distribution image or shell supplies a root filesystem or tools. Installed applications select their TLS backend. [Workload evidence](https://raw.githubusercontent.com/rocky-linux/sig-cloud-instance-images/e97a0074c037152e4950ac634fdd224d621f582c/index.json). The [distribution package index](https://dl.rockylinux.org/pub/rocky/10.3/BaseOS/x86_64/os/Packages/o/) lists `3.5.10-1.el10_3`. The installed patch version needs a digest-matched package inventory.
