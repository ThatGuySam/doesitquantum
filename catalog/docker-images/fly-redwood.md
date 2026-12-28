---
schema_version: 3
description: "Fly.io's RedwoodJS template builds the web frontend and API in separate stages."
description_source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/redwood/Dockerfile
latest_known_version: node:16.13.0-alpine
latest_known_version_source: https://raw.githubusercontent.com/superfly/flyctl/v0.5.36/scanner/templates/redwood/Dockerfile
latest_known_version_checked: 2026-12-17
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: both
aliases: []
id: fly-redwood
name: Fly.io RedwoodJS build/run (Docker image)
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
summary: Fly.io RedwoodJS build/run. Fly Launch generates these stages when it detects this project and finds no application Dockerfile. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-17
confidence: unverified
upstream_url: https://docs.fly.io/getting-started/get-started-by-framework
dependencies:
  - target: os/alpine
    constraint: "*"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/redwood/Dockerfile
  - target: runtime/nodejs
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/redwood/Dockerfile
---

Fly.io RedwoodJS build/run. Fly Launch generates these stages when it detects this project and finds no application Dockerfile. Default post-quantum TLS is undetermined for the workload.

Image or stack `node:16.13.0-alpine`. The current checked-in generator pins Node 16.13.0, which uses bundled OpenSSL. The Alpine package revision is unresolved. Fly writes a Dockerfile at launch. Its floating base tags can change on rebuild. Refresh literal versions in that file to move to a different tag, then redeploy.

Base OS. Alpine.

The [flyctl v0.5.36 template](https://raw.githubusercontent.com/superfly/flyctl/v0.5.36/scanner/templates/redwood/Dockerfile) specifies `ARG BASE_IMAGE=node:16.13.0-alpine` (accessed 2026-12-17).

Platform entry [`cloud/fly`](https://doesitquantum.com/cloud/fly/).

Sources [fly-frameworks](https://docs.fly.io/getting-started/get-started-by-framework), [fly-scanner--templates--redwood--Dockerfile](https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/redwood/Dockerfile), [fly-builder](https://docs.fly.io/reference/builders), [fly-redwood-scanner](https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/redwood.go), [node-tls](https://github.com/nodejs/node/blob/main/BUILDING.md).
