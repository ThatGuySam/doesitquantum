---
schema_version: 3
description: "The ibmjava image packages IBM’s Java software development kit."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/ibmjava/content.md
latest_known_version: latest@sha256:7d5ef7f3b57eb6444b70e35afd73b4ea2fb84e83378ce54470c15bd0ec88a01e
latest_known_version_source: https://registry-1.docker.io/v2/library/ibmjava/manifests/sha256:7d5ef7f3b57eb6444b70e35afd73b4ea2fb84e83378ce54470c15bd0ec88a01e
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/ibmjava
id: ibmjava
name: ibmjava (Docker image)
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
upstream_url: https://hub.docker.com/_/ibmjava
dependencies:
  - target: docker-images/ubuntu
    constraint: "22.04"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/ibmruntimes/ci.docker/9fda4f032076b03c5de273198eab5cc28d7872cb/ibmjava/8/jre/ubuntu/Dockerfile
  - target: os/ubuntu
    constraint: "22.04"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/ubuntu
  - target: runtime/java
    constraint: 8.0.8.75
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/ibmruntimes/ci.docker/9fda4f032076b03c5de273198eab5cc28d7872cb/ibmjava/8/jre/ubuntu/Dockerfile
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The JDK or JRE provides JSSE and JCA. Application-specific provider overrides are unknown. [Workload evidence](https://raw.githubusercontent.com/ibmruntimes/ci.docker/9fda4f032076b03c5de273198eab5cc28d7872cb/ibmjava/8/jre/ubuntu/Dockerfile). The [distribution package index](https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedBinaries&binary_name=libssl3&exact_match=true&status=Published&distro_arch_series=https%3A%2F%2Fapi.launchpad.net%2F1.0%2Fubuntu%2Fjammy%2Famd64&ws.size=10) lists `3.0.2-0ubuntu1.31`. The installed patch version needs a digest-matched package inventory.
