---
schema_version: 3
description: "Fly.io's Rust template uses Cargo Chef to prepare dependencies and Cargo to compile the release binary."
description_source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/rust/Dockerfile
latest_known_version: lukemathwalker/cargo-chef:latest-rust-1
latest_known_version_source: https://raw.githubusercontent.com/superfly/flyctl/v0.5.36/scanner/templates/rust/Dockerfile
latest_known_version_checked: 2026-12-17
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: build
aliases: []
id: fly-rust-builder
name: Fly.io Rust Cargo Chef build (Docker image)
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
summary: Fly.io Rust Cargo Chef build. Fly Launch generates these stages when it detects this project and finds no application Dockerfile. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-17
confidence: unverified
upstream_url: https://docs.fly.io/getting-started/get-started-by-framework
dependencies:
  - target: runtime/rust
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/rust/Dockerfile
---

Fly.io Rust Cargo Chef build. Fly Launch generates these stages when it detects this project and finds no application Dockerfile. Default post-quantum TLS is undetermined for the workload.

Image or stack `lukemathwalker/cargo-chef:latest-rust-1`. The floating Cargo Chef tag follows its upstream build. TLS depends on the Rust dependency features. Fly writes a Dockerfile at launch. Its floating base tags can change on rebuild. Refresh literal versions in that file to move to a different tag, then redeploy.

The [flyctl v0.5.36 template](https://raw.githubusercontent.com/superfly/flyctl/v0.5.36/scanner/templates/rust/Dockerfile) specifies `FROM lukemathwalker/cargo-chef:latest-rust-1 AS chef` (accessed 2026-12-17).

Platform entry [`cloud/fly`](https://doesitquantum.com/cloud/fly/).

Sources [fly-frameworks](https://docs.fly.io/getting-started/get-started-by-framework), [fly-scanner--templates--rust--Dockerfile](https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/rust/Dockerfile), [fly-builder](https://docs.fly.io/reference/builders), [fly-cargo-chef](https://github.com/LukeMathWalker/cargo-chef).
