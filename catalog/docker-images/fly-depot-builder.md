---
schema_version: 3
description: "Fly.io's command-line tool can use Depot to build deployment images remotely from a Dockerfile."
description_source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/internal/build/imgsrc/depot.go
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
id: fly-depot-builder
name: Fly.io Depot remote builder (Docker image)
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
summary: Fly.io Depot remote builder. Fly's remote Dockerfile build uses Depot by default, subject to its documented fallback and opt-out. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://community.fly.io/t/depot-remote-builders-becoming-the-default/21756
---

Fly.io Depot remote builder. Fly's remote Dockerfile build uses Depot by default, subject to its documented fallback and opt-out. Default post-quantum TLS is undetermined for the workload.

Image or stack `Depot remote builder`. Build-worker image, OS and TLS package inventory are unpublished. The application's own build stages come from its Dockerfile. Fly and Depot maintain the remote worker service.

Platform entry [`cloud/fly`](https://doesitquantum.com/cloud/fly/).

Sources [fly-depot-default](https://community.fly.io/t/depot-remote-builders-becoming-the-default/21756), [fly-depot-up](https://community.fly.io/t/faster-more-reliable-image-deploys-for-all-remote-builders/26072), [fly-builder](https://fly.io/docs/reference/builders/).
