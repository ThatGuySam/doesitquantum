---
schema_version: 3
description: "MariaDB runs an open-source database server created by the original MySQL developers."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/mariadb/content.md
latest_known_version: latest@sha256:430ac7555f97779cb7aed55773932ef4abda8c42463e650c8086b4f8b6947806
latest_known_version_source: https://registry-1.docker.io/v2/library/mariadb/manifests/sha256:430ac7555f97779cb7aed55773932ef4abda8c42463e650c8086b4f8b6947806
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/mariadb
id: mariadb
name: mariadb (Docker image)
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
upstream_url: https://hub.docker.com/_/mariadb
dependencies:
  - target: docker-images/ubuntu
    constraint: resolute
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/MariaDB/mariadb-docker/611d3f9542fb72c990ade3d07117053a021f6f34/13.1/Dockerfile
  - target: os/ubuntu
    constraint: "26.04"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/ubuntu
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/MariaDB/mariadb-docker/611d3f9542fb72c990ade3d07117053a021f6f34/13.1/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The exact application package declares a dependency on the distro OpenSSL shared library. [Workload evidence](https://raw.githubusercontent.com/MariaDB/mariadb-docker/611d3f9542fb72c990ade3d07117053a021f6f34/13.1/Dockerfile). The [distribution package index](https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedBinaries&binary_name=libssl3t64&exact_match=true&status=Published&distro_arch_series=https%3A%2F%2Fapi.launchpad.net%2F1.0%2Fubuntu%2Fresolute%2Famd64&ws.size=10) lists `3.5.5-1ubuntu3.8`. The installed patch version needs a digest-matched package inventory.
