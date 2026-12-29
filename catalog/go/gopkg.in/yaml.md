---
schema_version: 3
description: Package yaml implements YAML support for the Go language.
description_source: https://pkg.go.dev/gopkg.in/yaml.v3
latest_known_version: v3.0.1
latest_known_version_source: https://proxy.golang.org/gopkg.in/yaml.v3/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package encodes and decodes YAML data in memory.
aliases:
  - go/gopkg.in/yaml.v2
  - go/gopkg.in/yaml.v3
registry: go/gopkg.in/yaml.v3
dependencies:
  - target: go/gopkg.in/check.v1
    constraint: v0.0.0-20161208181325-20d25e280405
    usage: runtime
    source: https://proxy.golang.org/gopkg.in/yaml.v3/@v/v3.0.1.mod
    basis: declared
id: gopkg.in/yaml
name: Go YAML
kind: package
ecosystem: go
vendor: go-yaml
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/go-yaml/yaml
      title: go-yaml/yaml repository description
      published: null
      accessed: 2026-12-03
      quote: YAML support for the Go language.
    - url: https://pkg.go.dev/gopkg.in/yaml@v3.0.1
      title: Go module publisher documentation
      published: null
      accessed: 2026-12-10
      quote: Package yaml implements YAML support for the Go language.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/go-yaml/yaml
      title: go-yaml/yaml repository description
      published: null
      accessed: 2026-12-03
      quote: YAML support for the Go language.
    - url: https://pkg.go.dev/gopkg.in/yaml@v3.0.1
      title: Go module publisher documentation
      published: null
      accessed: 2026-12-10
      quote: Package yaml implements YAML support for the Go language.
summary: No public-key cryptography in the package’s documented role.
last_verified: 2026-12-10
confidence: primary
versions:
  - version: v2.4.0
    released: 2020-11-17
    source: https://proxy.golang.org/gopkg.in/yaml.v2/@v/v2.4.0.info
    key_exchange:
      status: not-applicable
      since_version: null
      algorithm: null
      note: ""
      sources:
        - url: https://github.com/go-yaml/yaml
          title: go-yaml/yaml repository description
          published: null
          accessed: 2026-12-03
          quote: YAML support for the Go language.
    signatures:
      status: not-applicable
      since_version: null
      algorithm: null
      note: ""
      sources:
        - url: https://github.com/go-yaml/yaml
          title: go-yaml/yaml repository description
          published: null
          accessed: 2026-12-03
          quote: YAML support for the Go language.
    summary: No public-key cryptography in the package’s documented role.
    registry: go/gopkg.in/yaml.v2
    dependencies:
      - target: go/gopkg.in/check.v1
        constraint: v0.0.0-20161208181325-20d25e280405
        usage: possible
        source: https://proxy.golang.org/gopkg.in/yaml.v2/@v/v2.4.0.mod
    applicability:
      value: applicable
      reason_code: unreviewed
      reason: The available metadata leaves runtime network or public-key use unresolved.
  - version: v3.0.1
    released: 2022-05-27
    source: https://proxy.golang.org/gopkg.in/yaml.v3/@v/v3.0.1.info
    key_exchange:
      status: not-applicable
      since_version: null
      algorithm: null
      note: ""
      sources:
        - url: https://github.com/go-yaml/yaml
          title: go-yaml/yaml repository description
          published: null
          accessed: 2026-12-03
          quote: YAML support for the Go language.
    signatures:
      status: not-applicable
      since_version: null
      algorithm: null
      note: ""
      sources:
        - url: https://github.com/go-yaml/yaml
          title: go-yaml/yaml repository description
          published: null
          accessed: 2026-12-03
          quote: YAML support for the Go language.
    summary: No public-key cryptography in the package’s documented role.
    registry: go/gopkg.in/yaml.v3
    dependencies:
      - target: go/gopkg.in/check.v1
        constraint: v0.0.0-20161208181325-20d25e280405
        usage: possible
        source: https://proxy.golang.org/gopkg.in/yaml.v3/@v/v3.0.1.mod
    applicability:
      value: applicable
      reason_code: unreviewed
      reason: The available metadata leaves runtime network or public-key use unresolved.
---

No public-key cryptography in the package’s documented role.
