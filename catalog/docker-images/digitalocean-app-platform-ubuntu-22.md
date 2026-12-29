---
schema_version: 3
description: DigitalOcean App Platform offers an Ubuntu 22 buildpack stack for building and running apps from source.
description_source: https://raw.githubusercontent.com/digitalocean/template-job-manager/c6166de8964237391ab3ae625a58a5b759cdc07a/.do/app.yaml
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: both
aliases: []
id: digitalocean-app-platform-ubuntu-22
name: DigitalOcean App Platform buildpack build/run (Docker image)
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
summary: DigitalOcean App Platform buildpack build/run. App Platform detects a buildpack for source projects without a Dockerfile. The published default stack is Ubuntu 22. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://docs.digitalocean.com/products/app-platform/reference/buildpacks/
dependencies:
  - target: os/ubuntu
    constraint: "22.04"
    usage: possible
    basis: inferred
    source: https://docs.digitalocean.com/release-notes/app-platform/
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://launchpad.net/ubuntu/jammy/+source/openssl
---

DigitalOcean App Platform buildpack build/run. App Platform detects a buildpack for source projects without a Dockerfile. The published default stack is Ubuntu 22. Default post-quantum TLS is undetermined for the workload.

Image or stack `Ubuntu 22 stack`. The selected buildpack supplies the runtime. Standard Node bundles OpenSSL. The stack publication leaves the active image digest and linked libraries unresolved. DigitalOcean installs monthly package updates and releases security patches as available. It periodically publishes new Ubuntu stacks and schedules stack migrations.

Base OS. Ubuntu 22.04.

System crypto evidence. OpenSSL (distribution candidate only). The package index lists `3.0.2-0ubuntu1.31`.

Platform entry [`cloud/digitalocean-app-platform`](https://doesitquantum.com/cloud/digitalocean-app-platform/).

Sources [do-buildpacks](https://docs.digitalocean.com/products/app-platform/reference/buildpacks/), [do-default22](https://docs.digitalocean.com/release-notes/app-platform/), [do-policy](https://docs.digitalocean.com/products/app-platform/concepts/platform-upgrade-policy/), [do-node](https://docs.digitalocean.com/products/app-platform/reference/buildpacks/nodejs/), [do-python](https://docs.digitalocean.com/products/app-platform/reference/buildpacks/python/), [do-jammy](https://launchpad.net/ubuntu/jammy/+source/openssl), [node-tls](https://github.com/nodejs/node/blob/main/BUILDING.md).
