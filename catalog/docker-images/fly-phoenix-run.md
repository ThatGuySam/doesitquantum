---
schema_version: 3
description: "The Phoenix runtime stage copies the compiled release into a Debian image."
description_source: https://raw.githubusercontent.com/phoenixframework/phoenix/ca9bbebf1714ed30ba86a00a5aeff00326dc25b1/priv/templates/phx.gen.release/Dockerfile.eex
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: runtime
aliases: []
id: fly-phoenix-run
name: Fly.io Phoenix run (Docker image)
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
summary: Fly.io Phoenix run. Fly Launch generates these stages when it detects this project and finds no application Dockerfile. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-17
confidence: unverified
upstream_url: https://docs.fly.io/getting-started/get-started-by-framework
dependencies:
  - target: os/debian
    constraint: "*"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/phoenixframework/phoenix/ca9bbebf1714ed30ba86a00a5aeff00326dc25b1/priv/templates/phx.gen.release/Dockerfile.eex
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/phoenixframework/phoenix/ca9bbebf1714ed30ba86a00a5aeff00326dc25b1/priv/templates/phx.gen.release/Dockerfile.eex
    phase: runtime
  - target: runtime/erlang-otp
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/phoenixframework/phoenix/ca9bbebf1714ed30ba86a00a5aeff00326dc25b1/priv/templates/phx.gen.release/Dockerfile.eex
---

Fly.io Phoenix run. Fly Launch generates these stages when it detects this project and finds no application Dockerfile. Default post-quantum TLS is undetermined for the workload.

Image or stack `docker.io/debian:${DEBIAN_VERSION}`. The Phoenix generator installs system OpenSSL for the release, with exact package build determined by the app's Phoenix release and build date. Fly writes a Dockerfile at launch. Its floating base tags can change on rebuild. Refresh literal versions in that file to move to a different tag, then redeploy.

Base OS. Debian.

System crypto evidence. OpenSSL openssl (recipe declares installation).

The [Phoenix template](https://raw.githubusercontent.com/phoenixframework/phoenix/ca9bbebf1714ed30ba86a00a5aeff00326dc25b1/priv/templates/phx.gen.release/Dockerfile.eex) specifies `FROM ${RUNNER_IMAGE} AS final` (accessed 2026-12-17).

Platform entry [`cloud/fly`](https://doesitquantum.com/cloud/fly/).

Sources [fly-frameworks](https://docs.fly.io/getting-started/get-started-by-framework), [fly-builder](https://docs.fly.io/reference/builders), [fly-scanner--phoenix.go](https://raw.githubusercontent.com/superfly/flyctl/8e06abcf0ebb479b35414eff82609e115c63ee4e/scanner/phoenix.go), [fly-phx-task](https://raw.githubusercontent.com/phoenixframework/phoenix/ca9bbebf1714ed30ba86a00a5aeff00326dc25b1/lib/mix/tasks/phx.gen.release.ex).
