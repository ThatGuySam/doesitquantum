---
schema_version: 3
description: msgp generates Go code and provides a library for MessagePack serialization.
description_source: https://raw.githubusercontent.com/tinylib/msgp/c3ec6a5f8f37abe24e8123cd774dd19df85f1e22/README.md
latest_known_version: v1.6.5
latest_known_version_source: https://proxy.golang.org/github.com/tinylib/msgp/@latest
latest_known_version_checked: 2026-12-29
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: dependency
  reason: Development targets invoke Go for dependencies and use wget to fetch TinyGo during x86-64 CI runs.
  phase: build
aliases: []
registry: go/github.com/tinylib/msgp
id: github.com/tinylib/msgp
name: msgp
kind: package
ecosystem: go
vendor: tinylib
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-applicable
  note: The Makefile calls external programs for downloads. The Go module cache and build platform affect which requests run.
  since_version: null
  algorithm: null
  sources:
    - url: https://raw.githubusercontent.com/tinylib/msgp/c3ec6a5f8f37abe24e8123cd774dd19df85f1e22/Makefile
      title: msgp developer dependency setup v1.6.5
      published: null
      accessed: 2026-12-29
      quote: "get-deps:\n\tgo get -d -t ./..."
    - url: https://raw.githubusercontent.com/tinylib/msgp/c3ec6a5f8f37abe24e8123cd774dd19df85f1e22/Makefile
      title: msgp x86-64 CI downloads v1.6.5
      published: null
      accessed: 2026-12-29
      quote: "if [ `arch` == 'x86_64' ]; then \\\n\t\tsudo apt-get -y -q update; \\\n\t\tsudo apt-get -y -q install build-essential; \\\n\t\twget -q https://github.com/tinygo-org/tinygo/releases/download/v0.41.1/tinygo_0.41.1_amd64.deb; \\"
signatures:
  status: not-applicable
  note: The library serializes data. The build tools handle any authentication of downloaded packages.
  since_version: null
  algorithm: null
  sources:
    - url: https://raw.githubusercontent.com/tinylib/msgp/c3ec6a5f8f37abe24e8123cd774dd19df85f1e22/README.md
      title: msgp code generation and serialization v1.6.5
      published: null
      accessed: 2026-12-29
      quote: This is a code generation tool and serialization library for [MessagePack](http://msgpack.org).
    - url: https://raw.githubusercontent.com/tinylib/msgp/c3ec6a5f8f37abe24e8123cd774dd19df85f1e22/msgp/read.go
      title: msgp buffered input v1.6.5
      published: null
      accessed: 2026-12-29
      quote: "// NewReader returns a *Reader that\n// reads from the provided reader. The\n// reader will be buffered.\nfunc NewReader(r io.Reader) *Reader {"
summary: The library reads MessagePack from a supplied stream. The development Makefile delegates downloads to external tools, including wget for TinyGo on x86-64.
last_verified: 2026-12-29
confidence: primary
upstream_url: https://github.com/tinylib/msgp
dependencies:
  - target: go/github.com/philhofer/fwd
    constraint: v1.2.0
    usage: runtime
    source: https://proxy.golang.org/github.com/tinylib/msgp/@v/v1.6.5.mod
    basis: declared
    phase: runtime
  - target: go/golang.org/x/tools
    constraint: v0.22.0
    usage: runtime
    source: https://proxy.golang.org/github.com/tinylib/msgp/@v/v1.6.5.mod
    basis: declared
    phase: build
    scope: The generator formats generated Go files with the imports package.
  - target: tool/wget
    constraint: The x86-64 CI target invokes wget to download TinyGo over HTTPS.
    usage: possible
    phase: build
    source: https://raw.githubusercontent.com/tinylib/msgp/c3ec6a5f8f37abe24e8123cd774dd19df85f1e22/Makefile
    basis: inferred
---

The library reads MessagePack from a supplied stream. The development Makefile delegates downloads to external tools, including wget for TinyGo on x86-64.
