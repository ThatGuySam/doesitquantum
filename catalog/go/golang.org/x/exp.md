---
schema_version: 3
description: The x/exp module contains experimental Go packages and an archive of deprecated packages.
description_source: https://raw.githubusercontent.com/golang/exp/d2ce13eaf1d92d00147bbca1f83ae7eb8f73e96c/README.md
latest_known_version: "v0.0.0-20261218190411-d2ce13eaf1d9"
latest_known_version_source: https://proxy.golang.org/golang.org/x/exp/@latest
latest_known_version_checked: 2026-12-21
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases: []
registry: go/golang.org/x/exp
dependencies:
  - target: go/github.com/google/go-cmp
    constraint: v0.6.0
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/exp/@v/v0.0.0-20261218190411-d2ce13eaf1d9.mod
    basis: declared
  - target: go/golang.org/x/mod
    constraint: v0.44.0
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/exp/@v/v0.0.0-20261218190411-d2ce13eaf1d9.mod
    basis: declared
  - target: go/golang.org/x/tools
    constraint: v0.54.0
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/exp/@v/v0.0.0-20261218190411-d2ce13eaf1d9.mod
    basis: declared
  - target: go/golang.org/x/tools/go/packages/packagestest
    constraint: v0.1.1-deprecated
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/exp/@v/v0.0.0-20261218190411-d2ce13eaf1d9.mod
    basis: declared
id: "golang.org/x/exp"
name: "golang.org/x/exp"
kind: "package"
ecosystem: "go"
vendor: "Go project"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/golang/exp"
      title: "golang/exp repository description"
      published: null
      accessed: "2026-12-03"
      quote: "[mirror] Experimental and deprecated packages"
    - url: https://proxy.golang.org/golang.org/x/exp/@v/v0.0.0-20261218190411-d2ce13eaf1d9.info
      title: "Go module proxy record for golang.org/x/exp"
      published: null
      accessed: "2026-12-21"
      quote: "\"Version\":\"v0.0.0-20261218190411-d2ce13eaf1d9\""
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/golang/exp"
      title: "golang/exp repository description"
      published: null
      accessed: "2026-12-03"
      quote: "[mirror] Experimental and deprecated packages"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-21"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
