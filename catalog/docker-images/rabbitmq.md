---
schema_version: 3
description: "RabbitMQ routes messages between applications using protocols such as AMQP."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/rabbitmq/content.md
latest_known_version: latest@sha256:dea195907f1fe3a932dc5e9101c149657c208a6a4175d5d1615b2e7fbbf80797
latest_known_version_source: https://registry-1.docker.io/v2/library/rabbitmq/manifests/sha256:dea195907f1fe3a932dc5e9101c149657c208a6a4175d5d1615b2e7fbbf80797
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/rabbitmq
id: rabbitmq
name: rabbitmq (Docker image)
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
upstream_url: https://hub.docker.com/_/rabbitmq
dependencies:
  - target: docker-images/ubuntu
    constraint: "26.04"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/rabbitmq/e7b5459f70b3489bd10d4451d92d237a7d29b36b/4.4/ubuntu/Dockerfile
  - target: os/ubuntu
    constraint: "26.04"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/ubuntu
  - target: tool/openssl
    constraint: 3.5.10
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/rabbitmq/e7b5459f70b3489bd10d4451d92d237a7d29b36b/4.4/ubuntu/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

Erlang is built and checked against the image's private /opt/openssl tree. [Workload evidence](https://raw.githubusercontent.com/docker-library/rabbitmq/e7b5459f70b3489bd10d4451d92d237a7d29b36b/4.4/ubuntu/Dockerfile). The [distribution package index](https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedBinaries&binary_name=libssl3t64&exact_match=true&status=Published&distro_arch_series=https%3A%2F%2Fapi.launchpad.net%2F1.0%2Fubuntu%2Fresolute%2Famd64&ws.size=10) lists `3.5.5-1ubuntu3.8`. The installed patch version needs a digest-matched package inventory.
