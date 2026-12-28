---
schema_version: 3
description: "Drupal provides a PHP framework for managing website content."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/drupal/content.md
latest_known_version: latest@sha256:6c6954da541726676b10ee7369924d7050a5f68905d854ba509878537b368562
latest_known_version_source: https://registry-1.docker.io/v2/library/drupal/manifests/sha256:6c6954da541726676b10ee7369924d7050a5f68905d854ba509878537b368562
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/drupal
id: drupal
name: drupal (Docker image)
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
upstream_url: https://hub.docker.com/_/drupal
dependencies:
  - target: docker-images/php
    constraint: 8.5-apache-trixie
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/drupal/e09cd240b1b786c529651b18070b159731e82a57/11.4/php8.5/apache-trixie/Dockerfile
  - target: os/debian
    constraint: trixie
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/debian
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/drupal/e09cd240b1b786c529651b18070b159731e82a57/11.4/php8.5/apache-trixie/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The inherited PHP OpenSSL extension uses the distro library. The application can also choose a different backend. [Workload evidence](https://raw.githubusercontent.com/docker-library/drupal/e09cd240b1b786c529651b18070b159731e82a57/11.4/php8.5/apache-trixie/Dockerfile). The [distribution package index](https://packages.debian.org/trixie/amd64/libssl3t64) lists `3.5.10-1~deb13u1`. The installed patch version needs a digest-matched package inventory.
