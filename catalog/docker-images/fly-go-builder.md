---
schema_version: 3
description: "Fly.io's Go builder compiles the application into an executable for the runtime stage."
description_source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/go/Dockerfile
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
id: fly-go-builder
name: Fly.io Go build (Docker image)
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
summary: Fly.io Go build. Fly Launch generates these stages when it detects this project and finds no application Dockerfile. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://fly.io/docs/getting-started/get-started-by-framework/
dependencies:
  - target: os/debian
    constraint: 12 (bookworm)
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/go/Dockerfile
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/go/Dockerfile
    phase: build
  - target: runtime/go
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/go/Dockerfile
---

Fly.io Go build. Fly Launch generates these stages when it detects this project and finds no application Dockerfile. Default post-quantum TLS is undetermined for the workload.

Image or stack `golang:${GO_VERSION}-bookworm`. Standard Go compiles in crypto/tls. The template does not establish an installed OpenSSL version. Fly writes a Dockerfile at launch. Its floating base tags can change on rebuild. Refresh literal versions in that file to move to a different tag, then redeploy.

Base OS. Debian 12 (bookworm).

System crypto evidence. OpenSSL (distribution candidate only). The package index lists `3.0.22-1~deb12u2`.

Platform entry [`cloud/fly`](https://doesitquantum.com/cloud/fly/).

Sources [fly-frameworks](https://fly.io/docs/getting-started/get-started-by-framework/), [fly-scanner--templates--go--Dockerfile](https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/go/Dockerfile), [fly-builder](https://fly.io/docs/reference/builders/), [go-tls](https://pkg.go.dev/crypto/tls), [debian-security-bookworm](https://deb.debian.org/debian-security/dists/bookworm-security/main/binary-amd64/Packages.xz).
