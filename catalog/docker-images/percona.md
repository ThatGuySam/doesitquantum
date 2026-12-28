---
schema_version: 3
description: "Percona Server for MySQL runs a relational database derived from MySQL."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/percona/content.md
latest_known_version: latest@sha256:caab4e854bd75040d07802bf1862bfef1d2b4db0acbc9c4aaf5c21c698fdd393
latest_known_version_source: https://registry-1.docker.io/v2/library/percona/manifests/sha256:caab4e854bd75040d07802bf1862bfef1d2b4db0acbc9c4aaf5c21c698fdd393
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/percona
id: percona
name: percona (Docker image)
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
upstream_url: https://hub.docker.com/_/percona
dependencies:
  - target: docker-images/centos
    constraint: "8"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/percona/percona-docker/f1697b98ebb86a8d684c4192fa382b00ae1860ff/percona-server-5.7/Dockerfile-dockerhub
  - target: os/centos
    constraint: "8"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/percona/percona-docker/f1697b98ebb86a8d684c4192fa382b00ae1860ff/percona-server-5.7/Dockerfile-dockerhub
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The image metadata does not identify the workload TLS backend. [Workload evidence](https://raw.githubusercontent.com/percona/percona-docker/f1697b98ebb86a8d684c4192fa382b00ae1860ff/percona-server-5.7/Dockerfile-dockerhub).
