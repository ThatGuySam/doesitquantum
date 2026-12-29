---
schema_version: 3
description: Vercel’s hosted build environment runs on Amazon Linux 2023.
description_source: https://raw.githubusercontent.com/vercel/vercel/1171826449869b98c484b5932583f70cace3f924/packages/build-utils/src/provided-runtime.ts
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: build
aliases: []
id: vercel-build
name: Vercel managed build (Docker image)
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
summary: Vercel managed build. Vercel selects its managed build image for framework and source builds. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://vercel.com/docs/builds/build-image
dependencies:
  - target: os/amazon-linux
    constraint: "2023"
    usage: possible
    basis: inferred
    source: https://vercel.com/docs/builds/build-image
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://vercel.com/docs/builds/build-image
---

Vercel managed build. Vercel selects its managed build image for framework and source builds. Default post-quantum TLS is undetermined for the workload.

Image or stack `Vercel build image`. Node.js conventionally bundles OpenSSL. Other build tools may link Amazon Linux OpenSSL. The build image package revision and deployed Functions TLS provider are unpublished. Vercel maintains the build image. Users select supported runtime lines and Vercel manages their patch updates separately.

Base OS. Amazon Linux 2023.

System crypto evidence. OpenSSL openssl-libs (vendor lists packages; distribution candidate only). The package index lists `3.5.8-1.amzn2023.0.3`.

Platform entry [`cloud/vercel`](https://doesitquantum.com/cloud/vercel/).

Sources [vercel-build](https://vercel.com/docs/builds/build-image), [amazon-vcmp](https://docs.aws.amazon.com/linux/al2023/release-notes/vercmp-AL2023.12-AL2023.12.html), [vercel-functions](https://vercel.com/docs/functions/runtimes), [vercel-node](https://vercel.com/docs/functions/runtimes/node-js), [node-tls](https://github.com/nodejs/node/blob/main/BUILDING.md).
