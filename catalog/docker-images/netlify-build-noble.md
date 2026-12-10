---
schema_version: 3
description: null
description_source: null
latest_known_version: netlify/build:noble
latest_known_version_source: https://docs.netlify.com/build/configure-builds/available-software-at-build-time/
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: build
aliases: []
id: netlify-build-noble
name: Netlify managed build (Docker image)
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
summary: Netlify managed build. Netlify documents Noble as the current build image. Docker Hub publishes the noble tag. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://docs.netlify.com/build/configure-builds/available-software-at-build-time/
dependencies:
  - target: os/ubuntu
    constraint: "24.04"
    usage: possible
    basis: inferred
    source: https://docs.netlify.com/build/configure-builds/available-software-at-build-time/
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://packages.ubuntu.com/noble/libssl3t64
---

Netlify managed build. Netlify documents Noble as the current build image. Docker Hub publishes the noble tag. Default post-quantum TLS is undetermined for the workload.

Image or stack `netlify/build:noble`. Node ordinarily bundles OpenSSL, and system packages may use Ubuntu OpenSSL. The published tag metadata does not expose its installed package revision. Netlify updates the managed build image. New builds use the selected build-image family and configured language versions.

Base OS. Ubuntu 24.04.

System crypto evidence. OpenSSL (distribution candidate only). The package index lists `3.0.13-0ubuntu3.18`.

Platform entry [`cloud/netlify`](https://doesitquantum.com/cloud/netlify/).

Sources [netlify-build](https://docs.netlify.com/build/configure-builds/available-software-at-build-time/), [netlify-tag-noble](https://hub.docker.com/v2/repositories/netlify/build/tags/noble), [netlify-noble-oci](https://hub.docker.com/layers/netlify/build/noble/images/sha256-ba2531fb299b667ea22fa7bf809f272834674afcecb05e7fda3424adcebe24df), [netlify-node](https://docs.netlify.com/build/functions/get-started/), [node-tls](https://github.com/nodejs/node/blob/main/BUILDING.md), [ubuntu24](https://packages.ubuntu.com/noble/libssl3t64).
