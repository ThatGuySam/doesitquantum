---
schema_version: 3
description: Render’s native runtimes build and run web services from Git repositories in the selected language.
description_source: https://raw.githubusercontent.com/render-oss/terraform-provider-render/e98b5cfb4ad3c542a6d7d4af11aa0c12d6d367be/docs/resources/web_service.md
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
id: render-native
name: Render native runtimes (Docker image)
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
summary: Render native runtimes. Render chooses a native environment after the language is selected or detected. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://render.com/docs/native-runtimes
dependencies:
  - target: os/debian
    constraint: bookworm
    usage: possible
    basis: inferred
    source: https://render.com/docs/native-runtimes
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://packages.debian.org/bookworm/libssl3
---

Render native runtimes. Render chooses a native environment after the language is selected or detected. Default post-quantum TLS is undetermined for the workload.

Image or stack `Render native runtimes`. Render lists Node.js, Python, Ruby, Go, Rust and Elixir. Node normally bundles OpenSSL and standard Go uses crypto/tls. Render's Python, Ruby and Erlang linkage is unconfirmed. Render maintains the native environment and documents language selection separately. Go follows the latest stable release by default. The underlying package rollout cadence is unpublished in the cited docs.

Base OS. Debian 12 (bookworm).

System crypto evidence. OpenSSL libssl3 (distribution candidate only). The package index lists `3.0.22-1~deb12u2`.

Platform entry [`cloud/render`](https://doesitquantum.com/cloud/render/).

Sources [render](https://render.com/docs/native-runtimes), [render-lang](https://render.com/docs/language-support), [debian12](https://packages.debian.org/bookworm/libssl3), [debian-security-bookworm](https://deb.debian.org/debian-security/dists/bookworm-security/main/binary-amd64/Packages.xz), [node-tls](https://github.com/nodejs/node/blob/main/BUILDING.md), [go-tls](https://pkg.go.dev/crypto/tls).
