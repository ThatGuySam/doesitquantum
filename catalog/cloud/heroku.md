---
schema_version: 3
description: Heroku builds and runs applications on managed stacks.
description_source: https://devcenter.heroku.com/articles/stack
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The workload’s networking and cryptographic settings depend on its runtime.
aliases: []
id: heroku
name: Heroku
kind: cloud-service
ecosystem: cloud
vendor: Salesforce Heroku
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
summary: Heroku-24 is the default buildpack stack. Workload TLS depends on the app and its runtime.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://devcenter.heroku.com/articles/stack
dependencies:
  - target: docker-images/heroku-24
    constraint: heroku/heroku:24
    usage: possible
    phase: runtime
    source: https://devcenter.heroku.com/articles/stack
    basis: declared
  - target: docker-images/heroku-24-build
    constraint: heroku/heroku:24-build
    usage: possible
    phase: build
    source: https://devcenter.heroku.com/articles/stack
    basis: declared
  - target: docker-images/heroku-24-cnb-builder
    constraint: heroku/builder:24
    usage: possible
    phase: build
    source: https://devcenter.heroku.com/articles/stack
    basis: declared
---

Heroku-24 is the default buildpack stack. Workload TLS depends on the app and its runtime.

## Default images

- [heroku/heroku:24](https://doesitquantum.com/docker-images/heroku-24/). New Cedar buildpack apps use heroku-24. Fir defaults to the corresponding CNB base.
- [heroku/heroku:24-build](https://doesitquantum.com/docker-images/heroku-24-build/). Selected with the default Heroku-24 buildpack stack.
- [heroku/builder:24](https://doesitquantum.com/docker-images/heroku-24-cnb-builder/). Selected with the default Heroku-24 buildpack stack.

[Platform documentation](https://devcenter.heroku.com/articles/stack)
