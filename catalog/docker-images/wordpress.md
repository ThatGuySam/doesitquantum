---
schema_version: 3
description: "WordPress uses PHP and MySQL to manage websites and blogs."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/wordpress/content.md
latest_known_version: latest@sha256:b7e75a20416ceefe24762ce6b007fb5fe22aaf10c4de72e5435a7f1a926c021f
latest_known_version_source: https://registry-1.docker.io/v2/library/wordpress/manifests/sha256:b7e75a20416ceefe24762ce6b007fb5fe22aaf10c4de72e5435a7f1a926c021f
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/wordpress
id: wordpress
name: wordpress (Docker image)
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
upstream_url: https://hub.docker.com/_/wordpress
dependencies:
  - target: docker-images/php
    constraint: 8.3-apache
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/wordpress/fc1a546d6def72c1f3cd43cbc63d7320678243ca/latest/php8.3/apache/Dockerfile
  - target: os/debian
    constraint: trixie
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/wordpress/fc1a546d6def72c1f3cd43cbc63d7320678243ca/latest/php8.3/apache/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The inherited PHP OpenSSL extension uses the distro library. The application can also choose a different backend. [Workload evidence](https://raw.githubusercontent.com/docker-library/wordpress/fc1a546d6def72c1f3cd43cbc63d7320678243ca/latest/php8.3/apache/Dockerfile). The [distribution package index](https://packages.debian.org/trixie/amd64/libssl3t64) lists `3.5.10-1~deb13u1`. The installed patch version needs a digest-matched package inventory.
