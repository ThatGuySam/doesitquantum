---
schema_version: 3
description: "Fly.io's Node.js template uses a versioned Node image as its application base."
description_source: https://raw.githubusercontent.com/fly-apps/dockerfile-node/aaa86cf918fcf0d87dc15aeac0246e463305004f/templates/Dockerfile.ejs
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
id: fly-node
name: Fly.io Node.js framework build/run (Docker image)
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
summary: Fly.io Node.js framework build/run. Fly Launch generates these stages when it detects this project and finds no application Dockerfile. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-17
confidence: unverified
upstream_url: https://docs.fly.io/getting-started/get-started-by-framework
dependencies:
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/fly-apps/dockerfile-node/aaa86cf918fcf0d87dc15aeac0246e463305004f/templates/Dockerfile.ejs
    phase: both
  - target: runtime/nodejs
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/fly-apps/dockerfile-node/aaa86cf918fcf0d87dc15aeac0246e463305004f/templates/Dockerfile.ejs
---

Fly.io Node.js framework build/run. Fly Launch generates these stages when it detects this project and finds no application Dockerfile. Default post-quantum TLS is undetermined for the workload.

Image or stack `node:${NODE_VERSION}-<variant>`. The standard upstream Node binary bundles OpenSSL. Node version and OS variant follow the project and generator settings. Fly writes a Dockerfile at launch. Its floating base tags can change on rebuild. Refresh literal versions in that file to move to a different tag, then redeploy.

The [Node.js template](https://raw.githubusercontent.com/fly-apps/dockerfile-node/aaa86cf918fcf0d87dc15aeac0246e463305004f/templates/Dockerfile.ejs) specifies `FROM node:${NODE_VERSION}-<%= variant %>` (accessed 2026-12-17).

Platform entry [`cloud/fly`](https://doesitquantum.com/cloud/fly/).

Sources [fly-frameworks](https://docs.fly.io/getting-started/get-started-by-framework), [fly-builder](https://docs.fly.io/reference/builders), [fly-scanner--jsFramework.go](https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/jsFramework.go), [node-tls](https://github.com/nodejs/node/blob/main/BUILDING.md).
