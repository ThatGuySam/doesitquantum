---
schema_version: 3
description: Fly Proxy routes incoming traffic to applications running on Fly.io.
description_source: https://docs.fly.io/networking/tls
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "fly"
name: "Fly.io Fly Proxy TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Fly.io"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The published cipher suites do not identify hybrid groups."
  sources:
    - url: "https://docs.fly.io/networking/tls"
      title: "TLS Support - Fly.io"
      published: null
      accessed: "2026-12-03"
      quote: "TLS 1.3: TLS_AES_128_GCM_SHA256"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA / ECDSA"
  note: "The managed Let’s Encrypt production chain uses classical signatures."
  sources:
    - url: "https://letsencrypt.org/2026/06/03/pq-certs"
      title: "A Post-Quantum Future for Let's Encrypt - Let's Encrypt"
      published: "2026-06-03"
      accessed: "2026-12-03"
      quote: "We are targeting late 2026 for a staging environment that issues MTCs, and 2027 for a production-ready environment."
    - url: "https://fly.io/blog/how-to-custom-domains-with-fly/"
      title: "How to do Custom Domains with Fly · The Fly BlogFlyBlogFlyFly"
      published: null
      accessed: "2026-12-03"
      quote: "auto-renewing Let’s Encrypt TLS certificates"
    - url: "https://letsencrypt.org/certificates/"
      title: "Chains of Trust - Let's Encrypt"
      published: null
      accessed: "2026-12-03"
      quote: "Key type: ECDSA P-384"
summary: "Verify the negotiated group on the specific Fly Proxy endpoint."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
docs_url: "https://docs.fly.io/networking/tls"
docs_title: "TLS Support - Fly.io"
how_to_check: "Verify the negotiated group on the specific Fly Proxy endpoint."
headline_scope: tls
scope_sources:
- url: https://docs.fly.io/networking/tls
  title: TLS Support - Fly.io
  published: null
  accessed: '2026-12-03'
  quote: 'TLS 1.3: TLS_AES_128_GCM_SHA256'
  id: key-exchange-1
- url: https://letsencrypt.org/2026/06/03/pq-certs
  title: A Post-Quantum Future for Let's Encrypt - Let's Encrypt
  published: '2026-06-03'
  accessed: '2026-12-03'
  quote: We are targeting late 2026 for a staging environment that issues MTCs, and 2027 for a production-ready environment.
  id: signatures-1
- url: https://fly.io/blog/how-to-custom-domains-with-fly/
  title: How to do Custom Domains with Fly · The Fly BlogFlyBlogFlyFly
  published: null
  accessed: '2026-12-03'
  quote: auto-renewing Let’s Encrypt TLS certificates
  id: signatures-2
- url: https://letsencrypt.org/certificates/
  title: Chains of Trust - Let's Encrypt
  published: null
  accessed: '2026-12-03'
  quote: 'Key type: ECDSA P-384'
  id: signatures-3
scopes:
- id: tls
  label: Fly Proxy inbound HTTPS
  operation: tls
  plane: data
  applies_when: Verify the negotiated group on the specific Fly Proxy endpoint.
  roles:
  - server
  role_coverage: complete
  role_source_refs:
  - key-exchange-1
  - signatures-1
  - signatures-2
  - signatures-3
  claims:
  - role: server
    capability: key_exchange
    status: unknown
    note: The TLS cipher suite list does not identify hybrid key exchange groups.
    source_refs:
    - key-exchange-1
  - role: server
    capability: signatures
    status: not-pq
    note: The managed Let’s Encrypt production chain uses classical signatures.
    basis: primary
    since_version: null
    algorithm: RSA / ECDSA
    source_refs:
    - signatures-1
    - signatures-2
    - signatures-3
  dependency_review:
    key_exchange: unreviewed
    signatures: unreviewed
  requirements: []
dependencies:
  - target: docker-images/fly-depot-builder
    constraint: Depot remote builder
    usage: possible
    phase: build
    source: https://community.fly.io/t/depot-remote-builders-becoming-the-default/21756
    basis: declared
  - target: docker-images/fly-go-builder
    constraint: golang:${GO_VERSION}-bookworm
    usage: possible
    phase: build
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-go-run
    constraint: debian:bookworm
    usage: possible
    phase: runtime
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-rust-builder
    constraint: lukemathwalker/cargo-chef:latest-rust-1
    usage: possible
    phase: build
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-rust-run
    constraint: debian:bookworm-slim
    usage: possible
    phase: runtime
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-python-build
    constraint: python:<detected version>
    usage: possible
    phase: build
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-python-run
    constraint: python:<detected version>-slim
    usage: possible
    phase: runtime
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-django
    constraint: python:${PYTHON_VERSION}
    usage: possible
    phase: both
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-flask
    constraint: python:${PYTHON_VERSION}-slim
    usage: possible
    phase: both
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-rails
    constraint: ruby:${RUBY_VERSION}-slim
    usage: possible
    phase: both
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-ruby
    constraint: ruby:${RUBY_VERSION}-slim
    usage: possible
    phase: both
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-bridgetown
    constraint: ruby:${RUBY_VERSION}-slim
    usage: possible
    phase: both
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-node
    constraint: node:${NODE_VERSION}-<variant>
    usage: possible
    phase: both
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-bun
    constraint: oven/bun:${BUN_VERSION}-<variant>
    usage: possible
    phase: both
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-dotnet-build
    constraint: mcr.microsoft.com/dotnet/sdk:${DOTNET_SDK_VERSION}-alpine
    usage: possible
    phase: build
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-dotnet-run
    constraint: mcr.microsoft.com/dotnet/aspnet:${DOTNET_SDK_VERSION}
    usage: possible
    phase: runtime
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-deno-binary
    constraint: denoland/deno:bin-2.4.5
    usage: possible
    phase: build
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-deno-distroless
    constraint: gcr.io/distroless/cc
    usage: possible
    phase: build
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-deno-run
    constraint: alpine:latest
    usage: possible
    phase: runtime
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-laravel
    constraint: ubuntu:22.04
    usage: possible
    phase: runtime
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-laravel-assets
    constraint: node:${NODE_VERSION}
    usage: possible
    phase: build
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-phoenix-build
    constraint: docker.io/hexpm/elixir:<elixir>-erlang-<otp>-debian-<release>
    usage: possible
    phase: build
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-phoenix-run
    constraint: docker.io/debian:${DEBIAN_VERSION}
    usage: possible
    phase: runtime
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-static
    constraint: pierrezemb/gostatic:latest
    usage: possible
    phase: runtime
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-redwood
    constraint: node:16.13.0-alpine
    usage: possible
    phase: both
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-lucky-crystal
    constraint: crystallang/crystal:1.3.2-alpine
    usage: possible
    phase: build
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-lucky-node
    constraint: node:alpine
    usage: possible
    phase: build
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
  - target: docker-images/fly-lucky-run
    constraint: alpine:latest
    usage: possible
    phase: runtime
    source: https://fly.io/docs/getting-started/get-started-by-framework/
    basis: declared
---

Verify the negotiated group on the specific Fly Proxy endpoint.

## Default images

- Depot remote builder default image [`Depot remote builder`](https://doesitquantum.com/docker-images/fly-depot-builder/). Fly's remote Dockerfile build uses Depot by default, subject to its documented fallback and opt-out.
- Go build default image [`golang:${GO_VERSION}-bookworm`](https://doesitquantum.com/docker-images/fly-go-builder/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile.
- Go run default image [`debian:bookworm`](https://doesitquantum.com/docker-images/fly-go-run/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile.
- Rust Cargo Chef build default image [`lukemathwalker/cargo-chef:latest-rust-1`](https://doesitquantum.com/docker-images/fly-rust-builder/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile.
- Rust run default image [`debian:bookworm-slim`](https://doesitquantum.com/docker-images/fly-rust-run/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile.
- Python build default image [`python:<detected version>`](https://doesitquantum.com/docker-images/fly-python-build/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile. The scanner may use this general path for FastAPI and Streamlit.
- Python run default image [`python:<detected version>-slim`](https://doesitquantum.com/docker-images/fly-python-run/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile. The scanner may use this general path for FastAPI and Streamlit.
- Django build/run default image [`python:${PYTHON_VERSION}`](https://doesitquantum.com/docker-images/fly-django/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile.
- Flask build/run default image [`python:${PYTHON_VERSION}-slim`](https://doesitquantum.com/docker-images/fly-flask/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile.
- Rails build/run default image [`ruby:${RUBY_VERSION}-slim`](https://doesitquantum.com/docker-images/fly-rails/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile.
- Ruby build/run default image [`ruby:${RUBY_VERSION}-slim`](https://doesitquantum.com/docker-images/fly-ruby/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile.
- Bridgetown build/run default image [`ruby:${RUBY_VERSION}-slim`](https://doesitquantum.com/docker-images/fly-bridgetown/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile.
- Node.js framework build/run default image [`node:${NODE_VERSION}-<variant>`](https://doesitquantum.com/docker-images/fly-node/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile.
- Bun framework build/run default image [`oven/bun:${BUN_VERSION}-<variant>`](https://doesitquantum.com/docker-images/fly-bun/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile.
- .NET SDK build default image [`mcr.microsoft.com/dotnet/sdk:${DOTNET_SDK_VERSION}-alpine`](https://doesitquantum.com/docker-images/fly-dotnet-build/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile.
- ASP.NET run default image [`mcr.microsoft.com/dotnet/aspnet:${DOTNET_SDK_VERSION}`](https://doesitquantum.com/docker-images/fly-dotnet-run/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile.
- Deno binary stage default image [`denoland/deno:bin-2.4.5`](https://doesitquantum.com/docker-images/fly-deno-binary/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile.
- Deno library stage default image [`gcr.io/distroless/cc`](https://doesitquantum.com/docker-images/fly-deno-distroless/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile.
- Deno run default image [`alpine:latest`](https://doesitquantum.com/docker-images/fly-deno-run/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile.
- Laravel PHP run default image [`ubuntu:22.04`](https://doesitquantum.com/docker-images/fly-laravel/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile.
- Laravel frontend asset build default image [`node:${NODE_VERSION}`](https://doesitquantum.com/docker-images/fly-laravel-assets/). Fly's Laravel generator selects the Node stage when the app needs frontend assets.
- Phoenix build default image [`docker.io/hexpm/elixir:<elixir>-erlang-<otp>-debian-<release>`](https://doesitquantum.com/docker-images/fly-phoenix-build/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile.
- Phoenix run default image [`docker.io/debian:${DEBIAN_VERSION}`](https://doesitquantum.com/docker-images/fly-phoenix-run/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile.
- Static site run default image [`pierrezemb/gostatic:latest`](https://doesitquantum.com/docker-images/fly-static/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile.
- RedwoodJS build/run default image [`node:16.13.0-alpine`](https://doesitquantum.com/docker-images/fly-redwood/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile.
- Lucky Crystal build default image [`crystallang/crystal:1.3.2-alpine`](https://doesitquantum.com/docker-images/fly-lucky-crystal/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile.
- Lucky assets build default image [`node:alpine`](https://doesitquantum.com/docker-images/fly-lucky-node/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile.
- Lucky run default image [`alpine:latest`](https://doesitquantum.com/docker-images/fly-lucky-run/). Fly Launch generates these stages when it detects this project and finds no application Dockerfile.
