---
schema_version: 3
description: "MySQL runs an open-source database server for websites and applications."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/mysql/content.md
latest_known_version: latest@sha256:b5f2c1dd03f6fc3ff1d2dbcdcb2419e379453aec8e13cc36217244c4048b1a7b
latest_known_version_source: https://registry-1.docker.io/v2/library/mysql/manifests/sha256:b5f2c1dd03f6fc3ff1d2dbcdcb2419e379453aec8e13cc36217244c4048b1a7b
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/mysql
id: mysql
name: mysql (Docker image)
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
upstream_url: https://hub.docker.com/_/mysql
dependencies:
  - target: docker-images/oraclelinux
    constraint: 9-slim
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/mysql/144f16cd0e72046391dc2b72e7d71f8a2f26974a/innovation/Dockerfile.oracle
  - target: os/oraclelinux
    constraint: "9"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/oraclelinux
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/docker-library/mysql/144f16cd0e72046391dc2b72e7d71f8a2f26974a/innovation/Dockerfile.oracle
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The exact MySQL server RPM requires OpenSSL libssl.so.3. [Workload evidence](https://raw.githubusercontent.com/docker-library/mysql/144f16cd0e72046391dc2b72e7d71f8a2f26974a/innovation/Dockerfile.oracle). The [distribution package index](https://yum.oracle.com/repo/OracleLinux/OL9/baseos/latest/x86_64/index.html) lists `3.5.9-1.0.1.el9_9`. The installed patch version needs a digest-matched package inventory.
