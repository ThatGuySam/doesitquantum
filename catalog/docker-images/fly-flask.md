---
schema_version: 3
description: "Fly.io's Flask template starts the app on port 8080 from a Python virtual environment."
description_source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/python-docker/Dockerfile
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
id: fly-flask
name: Fly.io Flask build/run (Docker image)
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
summary: Fly.io Flask build/run. Fly Launch generates these stages when it detects this project and finds no application Dockerfile. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-24
confidence: unverified
upstream_url: https://docs.fly.io/getting-started/get-started-by-framework
dependencies:
  - target: os/debian
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/superfly/flyctl/v0.5.41/scanner/templates/flask/Dockerfile
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/superfly/flyctl/v0.5.41/scanner/templates/flask/Dockerfile
    phase: both
  - target: runtime/python
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/superfly/flyctl/v0.5.41/scanner/templates/flask/Dockerfile
---

Fly.io Flask build/run. Fly Launch generates these stages when it detects this project and finds no application Dockerfile. Default post-quantum TLS is undetermined for the workload.

Image or stack `python:${PYTHON_VERSION}-slim`. CPython ssl uses OpenSSL. The distro release and linked package build vary with the resolved Python tag. Fly writes a Dockerfile at launch. Its floating base tags can change on rebuild. Refresh literal versions in that file to move to a different tag, then redeploy.

The [flyctl v0.5.41 template](https://raw.githubusercontent.com/superfly/flyctl/v0.5.41/scanner/templates/flask/Dockerfile), accessed 2026-12-24, selects the base image with `FROM python:${PYTHON_VERSION}-slim`.

Base OS. Debian.

System crypto evidence. OpenSSL (tag-dependent library).

Platform entry [`cloud/fly`](https://doesitquantum.com/cloud/fly/).

Sources [fly-frameworks](https://docs.fly.io/getting-started/get-started-by-framework), [fly-scanner--templates--flask--Dockerfile](https://raw.githubusercontent.com/superfly/flyctl/v0.5.41/scanner/templates/flask/Dockerfile), [fly-builder](https://docs.fly.io/reference/builders), [python-tls](https://docs.python.org/3/library/ssl.html), [fly-scanner--python.go](https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/python.go).
