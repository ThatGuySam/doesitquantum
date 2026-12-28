---
schema_version: 3
description: "Kong Gateway routes API requests for distributed applications and microservices."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/kong/content.md
latest_known_version: latest@sha256:5866385081be63f6a8b7fd88ccf4105254183e8223e4ff51eff769bda6e0ddae
latest_known_version_source: https://registry-1.docker.io/v2/library/kong/manifests/sha256:5866385081be63f6a8b7fd88ccf4105254183e8223e4ff51eff769bda6e0ddae
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/kong
id: kong
name: kong (Docker image)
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
upstream_url: https://hub.docker.com/_/kong
dependencies:
  - target: docker-images/ubuntu
    constraint: noble
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/Kong/docker-kong/79c4f5b728bb04f102984b9568b051301f7f04dd/ubuntu/Dockerfile
  - target: os/ubuntu
    constraint: "24.04"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/docker-library/official-images/1da0b437339f90bfca398074bac10753b8f6f591/library/ubuntu
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The recipe installs a Kong release artifact. Its embedded OpenResty crypto linkage is unknown from the recipe. [Workload evidence](https://raw.githubusercontent.com/Kong/docker-kong/79c4f5b728bb04f102984b9568b051301f7f04dd/ubuntu/Dockerfile). The [distribution package index](https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedBinaries&binary_name=libssl3t64&exact_match=true&status=Published&distro_arch_series=https%3A%2F%2Fapi.launchpad.net%2F1.0%2Fubuntu%2Fnoble%2Famd64&ws.size=10) lists `3.0.13-0ubuntu3.18`. The installed patch version needs a digest-matched package inventory.
