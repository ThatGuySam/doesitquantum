---
schema_version: 3
description: "Heroku's buildpacks use the Heroku-24 build image to prepare apps on Ubuntu 24.04."
description_source: https://raw.githubusercontent.com/heroku/cnb-builder-images/eb97688581d935b6dd74cd2421a615400835a758/builder-24/builder.toml
latest_known_version: heroku/heroku:24-build
latest_known_version_source: https://devcenter.heroku.com/articles/stack
latest_known_version_checked: 2026-12-20
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: build
aliases: []
id: heroku-24-build
name: Heroku 24 build base (Docker image)
kind: software
ecosystem: docker-images
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: "The Heroku router negotiates inbound TLS before a request reaches the app."
  sources:
    - url: https://devcenter.heroku.com/articles/post-quantum-readiness
      title: Heroku Post-Quantum TLS Readiness
      published: null
      accessed: 2026-12-20
      quote: "Your app’s code and your stack don’t negotiate TLS for inbound traffic."
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Heroku 24 build base. Selected with the default Heroku-24 buildpack stack. Default post-quantum TLS is undetermined for the workload.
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
    constraint: "*"
    usage: possible
    basis: declared
    source: https://devcenter.heroku.com/changelog-items/3829
    phase: build
---

Heroku 24 build base. Selected with the default Heroku-24 buildpack stack. Default post-quantum TLS is undetermined for the workload.

Image or stack `heroku/heroku:24-build`. Workload TLS varies by buildpack and language. Upstream Node normally bundles OpenSSL, Go includes crypto/tls and OpenJDK supplies JSSE. Heroku rolls out security fixes within the stack. Cedar overlays the slug on the latest base when a dyno starts, and Fir rebases the application image. Moving to another major stack requires a stack change and rebuild.

The Heroku router negotiates inbound TLS before a request reaches the app. [Heroku’s TLS guidance](https://devcenter.heroku.com/articles/post-quantum-readiness)

Base OS. Ubuntu 24.04.

System crypto evidence. OpenSSL libssl3t64 (underlying stack package list).

Sources [heroku-stack](https://devcenter.heroku.com/articles/stack), [heroku-builder-builder-24--builder.toml](https://raw.githubusercontent.com/heroku/cnb-builder-images/eb97688581d935b6dd74cd2421a615400835a758/builder-24/builder.toml), [heroku-up](https://devcenter.heroku.com/changelog-items/3829), [heroku-pkgs](https://devcenter.heroku.com/articles/stack-packages), [node-tls](https://github.com/nodejs/node/blob/main/BUILDING.md), [go-tls](https://pkg.go.dev/crypto/tls), [java-tls](https://docs.oracle.com/en/java/javase/25/security/java-secure-socket-extension-jsse-reference-guide.html).
