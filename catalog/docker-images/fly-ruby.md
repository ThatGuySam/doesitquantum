---
schema_version: 3
description: "Fly.io's Ruby template installs gems with Bundler and packages the application in a slim Ruby image."
description_source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/ruby/Dockerfile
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
id: fly-ruby
name: Fly.io Ruby build/run (Docker image)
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
summary: Fly.io Ruby build/run. Fly Launch generates these stages when it detects this project and finds no application Dockerfile. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-17
confidence: unverified
upstream_url: https://docs.fly.io/getting-started/get-started-by-framework
dependencies:
  - target: os/debian
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/ruby/Dockerfile
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/ruby/Dockerfile
    phase: both
  - target: runtime/ruby
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/ruby/Dockerfile
---

Fly.io Ruby build/run. Fly Launch generates these stages when it detects this project and finds no application Dockerfile. Default post-quantum TLS is undetermined for the workload.

Image or stack `ruby:${RUBY_VERSION}-slim`. The Ruby OpenSSL extension uses a linked library when present. The Debian release and package build depend on the Ruby tag. Fly writes a Dockerfile at launch. Its floating base tags can change on rebuild. Refresh literal versions in that file to move to a different tag, then redeploy.

Base OS. Debian.

System crypto evidence. OpenSSL (tag-dependent library).

The [flyctl v0.5.36 template](https://raw.githubusercontent.com/superfly/flyctl/v0.5.36/scanner/templates/ruby/Dockerfile) specifies `FROM ruby:$RUBY_VERSION-slim as base` (accessed 2026-12-17).

Platform entry [`cloud/fly`](https://doesitquantum.com/cloud/fly/).

Sources [fly-frameworks](https://docs.fly.io/getting-started/get-started-by-framework), [fly-scanner--templates--ruby--Dockerfile](https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/templates/ruby/Dockerfile), [fly-builder](https://docs.fly.io/reference/builders), [gitlab-ruby-pkgs](https://packages.debian.org/bookworm/amd64/libssl3).
