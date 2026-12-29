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
headline_scope: ruby-https
scopes:
  - id: ruby-https
    label: GitLab hosted CI jobs using Ruby Net::HTTP
    operation: tls
    plane: other
    applies_when: A GitLab.com hosted Linux Docker job omits its image, uses the Ruby 3.1.7 Bookworm build of ruby:3.1 and sends HTTPS through the stock Net::HTTP client.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - transport-1
      - transport-2
      - transport-3
      - transport-4
      - transport-5
      - transport-6
      - transport-7
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: tls-exchange
        group: transport
        role: client
        capability: key_exchange
        feature: GitLab hosted CI jobs using Ruby Net::HTTP
        target: runtime/ruby
        version_constraint: Ruby 3.1.7 with its bundled OpenSSL extension
        applies_when: A GitLab.com hosted Linux Docker job omits its image, uses the Ruby 3.1.7 Bookworm build of ruby:3.1 and sends HTTPS through the stock Net::HTTP client.
        source_refs:
          - transport-1
          - transport-2
          - transport-3
          - transport-4
          - transport-5
          - transport-6
          - transport-7
        selection: selected
        evaluation:
          status: unresolved
          note: The recipe identifies the Ruby release. The image tag does not pin the loaded libssl package, job settings or server credentials.
      - id: tls-signatures
        group: transport
        role: client
        capability: signatures
        feature: GitLab hosted CI jobs using Ruby Net::HTTP
        target: runtime/ruby
        version_constraint: Ruby 3.1.7 with its bundled OpenSSL extension
        applies_when: A GitLab.com hosted Linux Docker job omits its image, uses the Ruby 3.1.7 Bookworm build of ruby:3.1 and sends HTTPS through the stock Net::HTTP client.
        source_refs:
          - transport-1
          - transport-2
          - transport-3
          - transport-4
          - transport-5
          - transport-6
          - transport-7
        selection: selected
        evaluation:
          status: unresolved
          note: The recipe identifies the Ruby release. The image tag does not pin the loaded libssl package, job settings or server credentials.
scope_sources:
  - id: transport-1
    title: GitLab hosted Linux default image
    url: https://raw.githubusercontent.com/gitlabhq/gitlabhq/d7b9a6176ab4e279465ba3ee09922cde2b74de47/doc/ci/runners/hosted_runners/linux.md
    published: null
    accessed: 2026-12-29
    quote: If no image is set, the default is `ruby:3.1`.
  - id: transport-2
    title: Ruby 3.1.7 image base
    url: https://raw.githubusercontent.com/docker-library/ruby/5331b92f3bb60480a551b28b325e5c312d5ee794/3.1/bookworm/Dockerfile
    published: null
    accessed: 2026-12-29
    quote: FROM buildpack-deps:bookworm
  - id: transport-3
    title: Ruby image interpreter version
    url: https://raw.githubusercontent.com/docker-library/ruby/5331b92f3bb60480a551b28b325e5c312d5ee794/3.1/bookworm/Dockerfile
    published: null
    accessed: 2026-12-29
    quote: ENV RUBY_VERSION 3.1.7
  - id: transport-4
    title: Ruby 3.1.7 Net::HTTP HTTPS selection
    url: https://raw.githubusercontent.com/ruby/ruby/v3_1_7/lib/net/http.rb
    published: null
    accessed: 2026-12-29
    quote: :use_ssl => uri.scheme == 'https') {|http|
  - id: transport-5
    title: Ruby 3.1.7 Net::HTTP TLS socket
    url: https://raw.githubusercontent.com/ruby/ruby/v3_1_7/lib/net/http.rb
    published: null
    accessed: 2026-12-29
    quote: s = OpenSSL::SSL::SSLSocket.new(s, @ssl_context)
  - id: transport-6
    title: Ruby 3.1.7 Net::HTTP connection
    url: https://raw.githubusercontent.com/ruby/ruby/v3_1_7/lib/net/http.rb
    published: null
    accessed: 2026-12-29
    quote: ssl_socket_connect(s, @open_timeout)
  - id: transport-7
    title: Ruby 3.1.7 OpenSSL client handshake
    url: https://raw.githubusercontent.com/ruby/ruby/v3_1_7/ext/openssl/ossl_ssl.c
    published: null
    accessed: 2026-12-29
    quote: return ossl_start_ssl(self, SSL_connect, "SSL_connect", opts);
---

GitLab GitLab.com hosted Linux CI. GitLab.com hosted Linux Docker runners use this image if a job supplies no image. A self-managed Docker executor uses its runner configuration. Default post-quantum TLS is undetermined for the workload.

Image or stack `docker.io/library/ruby:3.1`. The amd64 configuration confirms Ruby 3.1.7. Ruby's OpenSSL extension links a library from its environment. The image configuration does not record that installed Debian package revision. GitLab controls its fallback. The observed Docker Hub tag was last published on 2025-03-26 and Ruby 3.1 has reached upstream end of maintenance.

Base OS. Debian 12 (bookworm).

System crypto evidence. OpenSSL libssl3 (base and Ruby confirmed by OCI config; package version unknown).

Sources [gitlab](https://docs.gitlab.com/ci/runners/hosted_runners/linux/), [gitlab-docker](https://docs.gitlab.com/runner/executors/docker/), [gitlab-ruby-tag](https://hub.docker.com/v2/repositories/library/ruby/tags/3.1), [gitlab-ruby-config](https://registry-1.docker.io/v2/library/ruby/blobs/sha256:9981df1d883b246c27c62f8ccb9b57d3e07d14cee8092299e102b4a69c35ea61), [ruby31-bookworm](https://raw.githubusercontent.com/docker-library/ruby/5331b92f3bb60480a551b28b325e5c312d5ee794/3.1/bookworm/Dockerfile), [gitlab-ruby-status](https://www.ruby-lang.org/en/news/2025/03/26/ruby-3-1-7-released/), [ruby-tls](https://github.com/ruby/openssl).
