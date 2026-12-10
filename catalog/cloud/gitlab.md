---
schema_version: 3
description: GitLab.com runs CI jobs on hosted Linux runners.
description_source: https://docs.gitlab.com/ci/runners/hosted_runners/linux/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The workload’s networking and cryptographic settings depend on its runtime.
aliases: []
id: gitlab
name: GitLab.com Hosted Linux CI Runners
kind: cloud-service
ecosystem: cloud
vendor: GitLab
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
summary: GitLab.com hosted Linux Docker runners use Ruby 3.1 when a job omits its image. Workload TLS depends on the job.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://docs.gitlab.com/ci/runners/hosted_runners/linux/
dependencies:
  - target: docker-images/gitlab-ci-ruby-3-1
    constraint: docker.io/library/ruby:3.1
    usage: possible
    phase: build
    source: https://docs.gitlab.com/ci/runners/hosted_runners/linux/
    basis: declared
---

GitLab.com hosted Linux Docker runners use Ruby 3.1 when a job omits its image. Workload TLS depends on the job.

## Default images

- [docker.io/library/ruby:3.1](https://doesitquantum.com/docker-images/gitlab-ci-ruby-3-1/). GitLab.com hosted Linux Docker runners use this image if a job supplies no image. A self-managed Docker executor uses its runner configuration.

[Platform documentation](https://docs.gitlab.com/ci/runners/hosted_runners/linux/)
