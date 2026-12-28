---
schema_version: 3
description: "Fly.io's static site template serves files from the image with goStatic on port 8080."
description_source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/static/Dockerfile
latest_known_version: pierrezemb/gostatic:latest
latest_known_version_source: https://raw.githubusercontent.com/superfly/flyctl/v0.5.36/scanner/templates/static/Dockerfile
latest_known_version_checked: 2026-12-17
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: runtime
aliases: []
id: fly-static
name: Fly.io Static site run (Docker image)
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
summary: Fly.io Static site run. Fly Launch generates these stages when it detects this project and finds no application Dockerfile. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-17
confidence: unverified
upstream_url: https://docs.fly.io/getting-started/get-started-by-framework
dependencies:
  - target: runtime/go
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/static/Dockerfile
---

Fly.io Static site run. Fly Launch generates these stages when it detects this project and finds no application Dockerfile. Default post-quantum TLS is undetermined for the workload.

Image or stack `pierrezemb/gostatic:latest`. The upstream scratch build serves HTTP and can redirect to HTTPS. The compiled Go program is the workload. Fly writes a Dockerfile at launch. Its floating base tags can change on rebuild. Refresh literal versions in that file to move to a different tag, then redeploy.

Base OS. scratch.

The [flyctl v0.5.36 template](https://raw.githubusercontent.com/superfly/flyctl/v0.5.36/scanner/templates/static/Dockerfile) specifies `FROM pierrezemb/gostatic` (accessed 2026-12-17).

Platform entry [`cloud/fly`](https://doesitquantum.com/cloud/fly/).

Sources [fly-frameworks](https://docs.fly.io/getting-started/get-started-by-framework), [fly-scanner--templates--static--Dockerfile](https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/static/Dockerfile), [fly-builder](https://docs.fly.io/reference/builders), [gostatic](https://github.com/PierreZ/goStatic).
