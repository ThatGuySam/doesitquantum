---
schema_version: 3
description: "The Fedora image provides a base for containers that run Fedora Linux."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/fedora/content.md
latest_known_version: latest@sha256:53d138f25f6738257c78553d51369b662efc0e0eb1cd1556a2fe0ad5a115be88
latest_known_version_source: https://registry-1.docker.io/v2/library/fedora/manifests/sha256:53d138f25f6738257c78553d51369b662efc0e0eb1cd1556a2fe0ad5a115be88
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/fedora
id: fedora
name: fedora (Docker image)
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
upstream_url: https://hub.docker.com/_/fedora
dependencies:
  - target: os/fedora
    constraint: "45"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/fedora
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The distribution image or shell supplies a root filesystem or tools. Installed applications select their TLS backend. [Workload evidence](https://raw.githubusercontent.com/fedora-cloud/docker-brew-fedora/a980be0a4c57354f94e13f0e70dd859ec3144ac8/x86_64/Dockerfile). The [distribution package index](https://packages.fedoraproject.org/pkgs/openssl/openssl-libs/index.html) lists `4.0.3-1.fc45`. The installed patch version needs a digest-matched package inventory.
