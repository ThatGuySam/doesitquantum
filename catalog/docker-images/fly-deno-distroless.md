---
schema_version: 3
description: "Fly.io's Deno template copies native libraries from a Distroless image into its Alpine runtime."
description_source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/deno/Dockerfile
latest_known_version: gcr.io/distroless/cc
latest_known_version_source: https://fly.io/docs/getting-started/get-started-by-framework/
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: build
aliases: []
id: fly-deno-distroless
name: Fly.io Deno library stage (Docker image)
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
summary: Fly.io Deno library stage. Fly Launch generates these stages when it detects this project and finds no application Dockerfile. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://fly.io/docs/getting-started/get-started-by-framework/
dependencies:
  - target: os/debian
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/deno/Dockerfile
---

Fly.io Deno library stage. Fly Launch generates these stages when it detects this project and finds no application Dockerfile. Default post-quantum TLS is undetermined for the workload.

Image or stack `gcr.io/distroless/cc`. This stage supplies shared objects to the run stage. The tag's OpenSSL package and release are unconfirmed. Fly writes a Dockerfile at launch. Its floating base tags can change on rebuild. Refresh literal versions in that file to move to a different tag, then redeploy.

Base OS. Debian.

Platform entry [`cloud/fly`](https://doesitquantum.com/cloud/fly/).

Sources [fly-frameworks](https://fly.io/docs/getting-started/get-started-by-framework/), [fly-scanner--templates--deno--Dockerfile](https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/deno/Dockerfile), [fly-builder](https://fly.io/docs/reference/builders/), [fly-scanner--deno.go](https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/deno.go).
