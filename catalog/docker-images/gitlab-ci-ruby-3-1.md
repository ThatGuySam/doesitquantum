---
schema_version: 3
description: "GitLab.com's hosted Linux runners use Ruby 3.1 by default when a CI job omits its image."
description_source: https://raw.githubusercontent.com/gitlabhq/gitlabhq/d7b9a6176ab4e279465ba3ee09922cde2b74de47/doc/ci/runners/hosted_runners/linux.md
latest_known_version: docker.io/library/ruby:3.1
latest_known_version_source: https://docs.gitlab.com/ci/runners/hosted_runners/linux/
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: build
aliases: []
id: gitlab-ci-ruby-3-1
name: GitLab GitLab.com hosted Linux CI (Docker image)
kind: software
ecosystem: docker-images
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: needs-info
  since_version: null
  algorithm: null
  note: The documented Bookworm Ruby build uses the OpenSSL 3.0 library family when the Ruby SSL extension is used. The effective group depends on the CI job, selected runtime and peer.
  sources:
    - url: https://raw.githubusercontent.com/docker-library/ruby/5331b92f3bb60480a551b28b325e5c312d5ee794/3.1/bookworm/Dockerfile
      title: Ruby 3.1.7 official Docker image build recipe
      published: null
      accessed: 2026-12-10
      quote: FROM buildpack-deps:bookworm
    - url: https://raw.githubusercontent.com/docker-library/buildpack-deps/master/debian/bookworm/Dockerfile
      title: Debian Bookworm buildpack-deps Docker recipe
      published: null
      accessed: 2026-12-10
      quote: libssl-dev
    - url: https://packages.debian.org/bookworm/libssl3
      title: Debian Bookworm OpenSSL shared library
      published: null
      accessed: 2026-12-10
      quote: Secure Sockets Layer toolkit - shared libraries
    - url: https://raw.githubusercontent.com/ruby/ruby/v3_1_7/ext/openssl/extconf.rb
      title: Ruby 3.1.7 OpenSSL extension build configuration
      published: null
      accessed: 2026-12-10
      quote: pkg_config("openssl")
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: GitLab GitLab.com hosted Linux CI. GitLab.com hosted Linux Docker runners use this image if a job supplies no image. A self-managed Docker executor uses its runner configuration. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://docs.gitlab.com/ci/runners/hosted_runners/linux/
dependencies:
  - target: os/debian
    constraint: bookworm
    usage: possible
    basis: declared
    source: https://registry-1.docker.io/v2/library/ruby/blobs/sha256:9981df1d883b246c27c62f8ccb9b57d3e07d14cee8092299e102b4a69c35ea61
  - target: runtime/ruby
    constraint: 3.1.7
    usage: possible
    basis: declared
    source: https://registry-1.docker.io/v2/library/ruby/blobs/sha256:9981df1d883b246c27c62f8ccb9b57d3e07d14cee8092299e102b4a69c35ea61
  - target: tool/openssl-3-0
    constraint: Debian Bookworm libssl3 for CI workloads that use its built-in Ruby OpenSSL extension
    usage: possible
    basis: inferred
    phase: runtime
    source: https://raw.githubusercontent.com/ruby/ruby/v3_1_7/ext/openssl/extconf.rb
---

GitLab GitLab.com hosted Linux CI. GitLab.com hosted Linux Docker runners use this image if a job supplies no image. A self-managed Docker executor uses its runner configuration. Default post-quantum TLS is undetermined for the workload.

Image or stack `docker.io/library/ruby:3.1`. The amd64 configuration confirms Ruby 3.1.7. Ruby's OpenSSL extension links a library from its environment. The image configuration does not record that installed Debian package revision. GitLab controls its fallback. The observed Docker Hub tag was last published on 2025-03-26 and Ruby 3.1 has reached upstream end of maintenance.

Base OS. Debian 12 (bookworm).

System crypto evidence. OpenSSL libssl3 (base and Ruby confirmed by OCI config; package version unknown).

Sources [gitlab](https://docs.gitlab.com/ci/runners/hosted_runners/linux/), [gitlab-docker](https://docs.gitlab.com/runner/executors/docker/), [gitlab-ruby-tag](https://hub.docker.com/v2/repositories/library/ruby/tags/3.1), [gitlab-ruby-config](https://registry-1.docker.io/v2/library/ruby/blobs/sha256:9981df1d883b246c27c62f8ccb9b57d3e07d14cee8092299e102b4a69c35ea61), [ruby31-bookworm](https://raw.githubusercontent.com/docker-library/ruby/5331b92f3bb60480a551b28b325e5c312d5ee794/3.1/bookworm/Dockerfile), [gitlab-ruby-status](https://www.ruby-lang.org/en/news/2025/03/26/ruby-3-1-7-released/), [ruby-tls](https://github.com/ruby/openssl).
