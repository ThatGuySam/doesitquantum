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
scope_sources:
  - id: trace-provider-1
    url: https://docs.gitlab.com/ci/runners/hosted_runners/linux/
    title: GitLab.com hosted Linux runner fallback
    published: null
    accessed: 2026-12-10
    quote: If no image is set, the default is ruby:3.1 .
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: GitLab.com hosted Linux Docker runners use Ruby 3.1 when a job omits its image. Workload TLS depends on the job.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs: []
      - role: client
        capability: signatures
        status: unknown
        source_refs: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: Hosted Linux runner default image and stock Ruby TLS
    operation: tls
    plane: data
    applies_when: When a GitLab.com hosted Linux Docker job omits its image and its code makes HTTPS requests using the stock OpenSSL-backed Ruby client in the default image.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: docker-images/gitlab-ci-ruby-3-1
        version_constraint: Documented default image ruby:3.1
        applies_when: When a GitLab.com hosted Linux Docker job omits its image and its code makes HTTPS requests using the stock OpenSSL-backed Ruby client in the default image.
        feature: Hosted Linux runner default image and stock Ruby TLS
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: docker-images/gitlab-ci-ruby-3-1
        version_constraint: Documented default image ruby:3.1
        applies_when: When a GitLab.com hosted Linux Docker job omits its image and its code makes HTTPS requests using the stock OpenSSL-backed Ruby client in the default image.
        feature: Hosted Linux runner default image and stock Ruby TLS
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

GitLab.com hosted Linux Docker runners use Ruby 3.1 when a job omits its image. Workload TLS depends on the job.

## Default images

- [docker.io/library/ruby:3.1](https://doesitquantum.com/docker-images/gitlab-ci-ruby-3-1/). GitLab.com hosted Linux Docker runners use this image if a job supplies no image. A self-managed Docker executor uses its runner configuration.

[Platform documentation](https://docs.gitlab.com/ci/runners/hosted_runners/linux/)
