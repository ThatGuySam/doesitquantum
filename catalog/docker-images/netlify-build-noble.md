---
schema_version: 3
description: Noble is a build image for Netlify’s automated site builds.
description_source: https://raw.githubusercontent.com/netlify/build/804b1b322d51066412b0ecfc9858cd35aa8b516e/packages/edge-bundler/node/bridge.ts
latest_known_version: netlify/build:noble
latest_known_version_source: https://docs.netlify.com/build/configure-builds/available-software-at-build-time/
latest_known_version_checked: 2026-12-20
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
  note: The published Linux/amd64 digest identifies the image but does not establish the TLS configuration of a build.
  sources:
    - url: https://hub.docker.com/v2/repositories/netlify/build/tags/noble
      title: Netlify Noble Linux/amd64 image on Docker Hub
      published: null
      accessed: 2026-12-20
      quote: "sha256:b440b7acd8a0a155fdb72b2acba35b1978fef5c26c0729eee6dcbfb2edaea2de"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Netlify managed build. Netlify documents Noble as the current build image. Docker Hub publishes the noble tag. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-20
confidence: primary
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

Docker Hub lists `sha256:b440b7acd8a0a155fdb72b2acba35b1978fef5c26c0729eee6dcbfb2edaea2de` for Linux/amd64 on 2026-12-20.

Base OS. Ubuntu 24.04.

System crypto evidence. OpenSSL (distribution candidate only). The package index lists `3.0.13-0ubuntu3.18`.

Platform entry [`cloud/netlify`](https://doesitquantum.com/cloud/netlify/).

Sources [netlify-build](https://docs.netlify.com/build/configure-builds/available-software-at-build-time/), [netlify-tag-noble](https://hub.docker.com/v2/repositories/netlify/build/tags/noble), [netlify-noble-oci](https://hub.docker.com/layers/netlify/build/noble/images/sha256-b440b7acd8a0a155fdb72b2acba35b1978fef5c26c0729eee6dcbfb2edaea2de), [netlify-node](https://docs.netlify.com/build/functions/get-started/), [node-tls](https://github.com/nodejs/node/blob/main/BUILDING.md), [ubuntu24](https://packages.ubuntu.com/noble/libssl3t64).
