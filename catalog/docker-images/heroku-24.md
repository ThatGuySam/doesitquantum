---
schema_version: 3
description: "The Heroku-24 runtime image runs apps built with Heroku's Ubuntu 24.04 buildpacks."
description_source: https://raw.githubusercontent.com/heroku/cnb-builder-images/eb97688581d935b6dd74cd2421a615400835a758/builder-24/builder.toml
latest_known_version: heroku/heroku:24
latest_known_version_source: https://devcenter.heroku.com/articles/stack
latest_known_version_checked: 2026-12-20
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: runtime
aliases: []
id: heroku-24
name: Heroku 24 run base (Docker image)
kind: software
ecosystem: docker-images
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: "Outbound TLS depends on the language runtime. Go, Node.js and the JVM use their own libraries. Python, Ruby, PHP and .NET use system libssl."
  sources:
    - url: https://devcenter.heroku.com/articles/post-quantum-readiness
      title: Heroku Post-Quantum TLS Readiness
      published: null
      accessed: 2026-12-20
      quote: "Go, Node.js, and the JVM negotiate TLS using their own libraries."
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Heroku 24 run base. New Cedar buildpack apps use heroku-24. Fir defaults to the corresponding CNB base. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-20
confidence: primary
upstream_url: https://devcenter.heroku.com/articles/stack
dependencies:
  - target: os/ubuntu
    constraint: "24.04"
    usage: possible
    basis: inferred
    source: https://raw.githubusercontent.com/heroku/cnb-builder-images/eb97688581d935b6dd74cd2421a615400835a758/builder-24/builder.toml
  - target: tool/openssl
    constraint: 3.0.13-0ubuntu3.16
    usage: possible
    basis: declared
    source: https://devcenter.heroku.com/changelog-items/3829
    phase: runtime
---

Heroku 24 run base. New Cedar buildpack apps use heroku-24. Fir defaults to the corresponding CNB base. Default post-quantum TLS is undetermined for the workload.

Image or stack `heroku/heroku:24`. Workload TLS varies by buildpack and language. Upstream Node normally bundles OpenSSL, Go includes crypto/tls and OpenJDK supplies JSSE. Heroku rolls out security fixes within the stack. Cedar overlays the slug on the latest base when a dyno starts, and Fir rebases the application image. Moving to another major stack requires a stack change and rebuild.

Outbound TLS depends on the language runtime. Go, Node.js and the JVM use their own libraries. Python, Ruby, PHP and .NET use system libssl. [Heroku’s TLS guidance](https://devcenter.heroku.com/articles/post-quantum-readiness)

Base OS. Ubuntu 24.04.

System crypto evidence. OpenSSL libssl3t64 3.0.13-0ubuntu3.16 (Heroku release notice, October 8, 2026).

Sources [heroku-stack](https://devcenter.heroku.com/articles/stack), [heroku-builder-builder-24--builder.toml](https://raw.githubusercontent.com/heroku/cnb-builder-images/eb97688581d935b6dd74cd2421a615400835a758/builder-24/builder.toml), [heroku-up](https://devcenter.heroku.com/changelog-items/3829), [heroku-pkgs](https://devcenter.heroku.com/articles/stack-packages), [node-tls](https://github.com/nodejs/node/blob/main/BUILDING.md), [go-tls](https://pkg.go.dev/crypto/tls), [java-tls](https://docs.oracle.com/en/java/javase/25/security/java-secure-socket-extension-jsse-reference-guide.html).
