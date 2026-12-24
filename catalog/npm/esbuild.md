---
schema_version: 3
description: Esbuild is a JavaScript and CSS bundler and minifier.
description_source: https://registry.npmjs.org/esbuild/latest
latest_known_version: 0.28.2
latest_known_version_source: https://registry.npmjs.org/esbuild/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: npm/esbuild
dependencies:
  - target: go/net/http
    constraint: v0.28.2 development server with certfile and keyfile configured
    basis: inferred
    phase: runtime
    usage: possible
    source: https://raw.githubusercontent.com/evanw/esbuild/v0.28.2/pkg/api/serve_other.go
  - target: npm/@esbuild/aix-ppc64
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/android-arm
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/android-arm64
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/android-x64
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/darwin-arm64
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/darwin-x64
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/freebsd-arm64
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/freebsd-x64
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/linux-arm
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/linux-arm64
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/linux-ia32
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/linux-loong64
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/linux-mips64el
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/linux-ppc64
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/linux-riscv64
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/linux-s390x
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/linux-x64
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/netbsd-arm64
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/netbsd-x64
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/openbsd-arm64
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/openbsd-x64
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/openharmony-arm64
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/sunos-x64
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/win32-arm64
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/win32-ia32
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
  - target: npm/@esbuild/win32-x64
    constraint: 0.28.2
    usage: possible
    source: https://registry.npmjs.org/esbuild/0.28.2
    basis: declared
id: "esbuild"
name: "esbuild"
kind: "package"
ecosystem: "npm"
vendor: "evanw"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://raw.githubusercontent.com/evanw/esbuild/v0.28.2/pkg/api/serve_other.go"
      title: "esbuild 0.28.2 HTTPS server"
      published: null
      accessed: "2026-12-24"
      quote: "err = server.ServeTLS(hack, serveOptions.Certfile, serveOptions.Keyfile)"
    - url: "https://registry.npmjs.org/esbuild/latest"
      title: "npm publisher metadata for esbuild"
      published: null
      accessed: "2026-12-03"
      quote: "An extremely fast JavaScript and CSS bundler and minifier."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://registry.npmjs.org/esbuild/latest"
      title: "npm publisher metadata for esbuild"
      published: null
      accessed: "2026-12-03"
      quote: "An extremely fast JavaScript and CSS bundler and minifier."
summary: "The optional HTTPS server uses Go’s HTTP server for TLS."
last_verified: "2026-12-24"
confidence: "primary"
---

The optional HTTPS server uses Go’s HTTP server for TLS.

[esbuild 0.28.2](https://raw.githubusercontent.com/evanw/esbuild/v0.28.2/pkg/api/serve_other.go) passes the configured certificate and key files to Go’s ServeTLS method.
