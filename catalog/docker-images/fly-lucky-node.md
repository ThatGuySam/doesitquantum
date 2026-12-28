---
schema_version: 3
description: "Fly.io's Lucky template builds frontend assets with Node.js on Alpine Linux."
description_source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/lucky/Dockerfile
latest_known_version: node:alpine
latest_known_version_source: https://fly.io/docs/getting-started/get-started-by-framework/
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: build
aliases: []
id: fly-lucky-node
name: Fly.io Lucky assets build (Docker image)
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
summary: Fly.io Lucky assets build. Fly Launch generates these stages when it detects this project and finds no application Dockerfile. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://fly.io/docs/getting-started/get-started-by-framework/
dependencies:
  - target: os/alpine
    constraint: "*"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/lucky/Dockerfile
  - target: runtime/nodejs
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/lucky/Dockerfile
---

Fly.io Lucky assets build. Fly Launch generates these stages when it detects this project and finds no application Dockerfile. Default post-quantum TLS is undetermined for the workload.

Image or stack `node:alpine`. Upstream Node bundles OpenSSL. The floating Node and Alpine versions resolve at build time. Fly writes a Dockerfile at launch. Its floating base tags can change on rebuild. Refresh literal versions in that file to move to a different tag, then redeploy.

Base OS. Alpine.

Platform entry [`cloud/fly`](https://doesitquantum.com/cloud/fly/).

Sources [fly-frameworks](https://fly.io/docs/getting-started/get-started-by-framework/), [fly-scanner--templates--lucky--Dockerfile](https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/lucky/Dockerfile), [fly-builder](https://fly.io/docs/reference/builders/), [fly-lucky-scanner](https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/lucky.go), [node-tls](https://github.com/nodejs/node/blob/main/BUILDING.md).
