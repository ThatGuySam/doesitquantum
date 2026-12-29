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
  - version: v2.4.1
    registry: go/go.yaml.in/yaml/v2
    released: 2025-06-02
    source: https://proxy.golang.org/go.yaml.in/yaml/v2/@v/v2.4.1.info
    key_exchange:
      status: not-applicable
      algorithm: null
      since_version: null
      note: Unmarshal decodes the supplied bytes into Go values.
      sources:
        - url: https://raw.githubusercontent.com/yaml/go-yaml/3a17399c1a8c05d7e93ca9686310a63c99df569d/yaml.go
          title: Go YAML v2.4.1 decoding
          published: null
          accessed: 2026-12-29
          quote: func Unmarshal(in []byte, out interface{}) (err error)
    signatures:
      status: not-applicable
      algorithm: null
      since_version: null
      note: Marshal serializes a supplied Go value as YAML.
      sources:
        - url: https://raw.githubusercontent.com/yaml/go-yaml/3a17399c1a8c05d7e93ca9686310a63c99df569d/yaml.go
          title: Go YAML v2.4.1 encoding
          published: null
          accessed: 2026-12-29
          quote: Marshal serializes the value provided into a YAML document.
    applicability:
      value: not-applicable
      reason_code: no-network-no-public-key
      reason: The library converts between Go data structures and YAML documents locally.
    summary: The library reads and writes YAML using data supplied by the caller. Only tests import check.v1.
    dependencies:
      - target: go/gopkg.in/check.v1
        constraint: v0.0.0-20161208181325-20d25e280405
        source: https://proxy.golang.org/go.yaml.in/yaml/v2/@v/v2.4.1.mod
        usage: runtime
        basis: declared
        phase: build
        scope: Only module tests import check.v1.
  - version: v2.4.2
    registry: go/go.yaml.in/yaml/v2
    released: 2025-06-02
    source: https://proxy.golang.org/go.yaml.in/yaml/v2/@v/v2.4.2.info
    key_exchange:
      status: not-applicable
      algorithm: null
      since_version: null
      note: Unmarshal decodes the supplied bytes into Go values.
      sources:
        - url: https://raw.githubusercontent.com/yaml/go-yaml/246a95c22c57f15ef6d3305a1f1b8a0b05e4d560/yaml.go
          title: Go YAML v2.4.2 decoding
          published: null
          accessed: 2026-12-29
          quote: func Unmarshal(in []byte, out interface{}) (err error)
    signatures:
      status: not-applicable
      algorithm: null
      since_version: null
      note: Marshal serializes a supplied Go value as YAML.
      sources:
        - url: https://raw.githubusercontent.com/yaml/go-yaml/246a95c22c57f15ef6d3305a1f1b8a0b05e4d560/yaml.go
          title: Go YAML v2.4.2 encoding
          published: null
          accessed: 2026-12-29
          quote: Marshal serializes the value provided into a YAML document.
    applicability:
      value: not-applicable
      reason_code: no-network-no-public-key
      reason: The library converts between Go data structures and YAML documents locally.
    summary: The library reads and writes YAML using data supplied by the caller. Only tests import check.v1.
    dependencies:
      - target: go/gopkg.in/check.v1
        constraint: v0.0.0-20161208181325-20d25e280405
        source: https://proxy.golang.org/go.yaml.in/yaml/v2/@v/v2.4.2.mod
        usage: runtime
        basis: declared
        phase: build
        scope: Only module tests import check.v1.
  - version: v2.4.3
    registry: go/go.yaml.in/yaml/v2
    released: 2025-09-11
    source: https://proxy.golang.org/go.yaml.in/yaml/v2/@v/v2.4.3.info
    key_exchange:
      status: not-applicable
      algorithm: null
      since_version: null
      note: Unmarshal decodes the supplied bytes into Go values.
      sources:
        - url: https://raw.githubusercontent.com/yaml/go-yaml/3b57511c5e469cd030f5df7705d1f4208aa8b339/yaml.go
          title: Go YAML v2.4.3 decoding
          published: null
          accessed: 2026-12-29
          quote: func Unmarshal(in []byte, out interface{}) (err error)
    signatures:
      status: not-applicable
      algorithm: null
      since_version: null
      note: Marshal serializes a supplied Go value as YAML.
      sources:
        - url: https://raw.githubusercontent.com/yaml/go-yaml/3b57511c5e469cd030f5df7705d1f4208aa8b339/yaml.go
          title: Go YAML v2.4.3 encoding
          published: null
          accessed: 2026-12-29
          quote: Marshal serializes the value provided into a YAML document.
    applicability:
      value: not-applicable
      reason_code: no-network-no-public-key
      reason: The library converts between Go data structures and YAML documents locally.
    summary: The library reads and writes YAML using data supplied by the caller. Only tests import check.v1.
    dependencies:
      - target: go/gopkg.in/check.v1
        constraint: v0.0.0-20161208181325-20d25e280405
        source: https://proxy.golang.org/go.yaml.in/yaml/v2/@v/v2.4.3.mod
        usage: runtime
        basis: declared
        phase: build
        scope: Only module tests import check.v1.
  - version: v2.4.4
    registry: go/go.yaml.in/yaml/v2
    released: 2026-03-06
    source: https://proxy.golang.org/go.yaml.in/yaml/v2/@v/v2.4.4.info
    key_exchange:
      status: not-applicable
      algorithm: null
      since_version: null
      note: Unmarshal decodes the supplied bytes into Go values.
      sources:
        - url: https://raw.githubusercontent.com/yaml/go-yaml/43b627a9da72517e91dbcf07cd10dfd6618423d8/yaml.go
          title: Go YAML v2.4.4 decoding
          published: null
          accessed: 2026-12-29
          quote: func Unmarshal(in []byte, out interface{}) (err error)
    signatures:
      status: not-applicable
      algorithm: null
      since_version: null
      note: Marshal serializes a supplied Go value as YAML.
      sources:
        - url: https://raw.githubusercontent.com/yaml/go-yaml/43b627a9da72517e91dbcf07cd10dfd6618423d8/yaml.go
          title: Go YAML v2.4.4 encoding
          published: null
          accessed: 2026-12-29
          quote: Marshal serializes the value provided into a YAML document.
    applicability:
      value: not-applicable
      reason_code: no-network-no-public-key
      reason: The library converts between Go data structures and YAML documents locally.
    summary: The library reads and writes YAML using data supplied by the caller. The module declares no external requirements.
    dependencies: []
  - version: v2.4.5
    registry: go/go.yaml.in/yaml/v2
    released: 2026-11-02
    source: https://proxy.golang.org/go.yaml.in/yaml/v2/@v/v2.4.5.info
    key_exchange:
      status: not-applicable
      algorithm: null
      since_version: null
      note: Unmarshal decodes the supplied bytes into Go values.
      sources:
        - url: https://raw.githubusercontent.com/yaml/go-yaml/a3edb83100f24a0091d92d57ce83b02988f5709b/yaml.go
          title: Go YAML v2.4.5 decoding
          published: null
          accessed: 2026-12-29
          quote: func Unmarshal(in []byte, out interface{}) (err error)
    signatures:
      status: not-applicable
      algorithm: null
      since_version: null
      note: Marshal serializes a supplied Go value as YAML.
      sources:
        - url: https://raw.githubusercontent.com/yaml/go-yaml/a3edb83100f24a0091d92d57ce83b02988f5709b/yaml.go
          title: Go YAML v2.4.5 encoding
          published: null
          accessed: 2026-12-29
          quote: Marshal serializes the value provided into a YAML document.
    applicability:
      value: not-applicable
      reason_code: no-network-no-public-key
      reason: The library converts between Go data structures and YAML documents locally.
    summary: The library reads and writes YAML using data supplied by the caller. The module declares no external requirements.
    dependencies: []
  - version: v3.0.2
    registry: go/go.yaml.in/yaml/v3
    released: 2025-06-02
    source: https://proxy.golang.org/go.yaml.in/yaml/v3/@v/v3.0.2.info
    key_exchange:
      status: not-applicable
      algorithm: null
      since_version: null
      note: Unmarshal decodes the supplied bytes into Go values.
      sources:
        - url: https://raw.githubusercontent.com/yaml/go-yaml/54df8f12afeb690cbd6d01dd27195a181059c982/yaml.go
          title: Go YAML v3.0.2 decoding
          published: null
          accessed: 2026-12-29
          quote: func Unmarshal(in []byte, out interface{}) (err error)
    signatures:
      status: not-applicable
      algorithm: null
      since_version: null
      note: Marshal serializes a supplied Go value as YAML.
      sources:
        - url: https://raw.githubusercontent.com/yaml/go-yaml/54df8f12afeb690cbd6d01dd27195a181059c982/yaml.go
          title: Go YAML v3.0.2 encoding
          published: null
          accessed: 2026-12-29
          quote: Marshal serializes the value provided into a YAML document.
    applicability:
      value: not-applicable
      reason_code: no-network-no-public-key
      reason: The library converts between Go data structures and YAML documents locally.
    summary: The library reads and writes YAML using data supplied by the caller. Only tests import check.v1.
    dependencies:
      - target: go/gopkg.in/check.v1
        constraint: v0.0.0-20161208181325-20d25e280405
        source: https://proxy.golang.org/go.yaml.in/yaml/v3/@v/v3.0.2.mod
        usage: runtime
        basis: declared
        phase: build
        scope: Only module tests import check.v1.
  - version: v3.0.3
    registry: go/go.yaml.in/yaml/v3
    released: 2025-06-02
    source: https://proxy.golang.org/go.yaml.in/yaml/v3/@v/v3.0.3.info
    key_exchange:
      status: not-applicable
      algorithm: null
      since_version: null
      note: Unmarshal decodes the supplied bytes into Go values.
      sources:
        - url: https://raw.githubusercontent.com/yaml/go-yaml/148efbbf2f90cec938ae080558d875f29bfaa18d/yaml.go
          title: Go YAML v3.0.3 decoding
          published: null
          accessed: 2026-12-29
          quote: func Unmarshal(in []byte, out interface{}) (err error)
    signatures:
      status: not-applicable
      algorithm: null
      since_version: null
      note: Marshal serializes a supplied Go value as YAML.
      sources:
        - url: https://raw.githubusercontent.com/yaml/go-yaml/148efbbf2f90cec938ae080558d875f29bfaa18d/yaml.go
          title: Go YAML v3.0.3 encoding
          published: null
          accessed: 2026-12-29
          quote: Marshal serializes the value provided into a YAML document.
    applicability:
      value: not-applicable
      reason_code: no-network-no-public-key
      reason: The library converts between Go data structures and YAML documents locally.
    summary: The library reads and writes YAML using data supplied by the caller. Only tests import check.v1.
    dependencies:
      - target: go/gopkg.in/check.v1
        constraint: v0.0.0-20161208181325-20d25e280405
        source: https://proxy.golang.org/go.yaml.in/yaml/v3/@v/v3.0.3.mod
        usage: runtime
        basis: declared
        phase: build
        scope: Only module tests import check.v1.
  - version: v3.0.4
    registry: go/go.yaml.in/yaml/v3
    released: 2025-06-29
    source: https://proxy.golang.org/go.yaml.in/yaml/v3/@v/v3.0.4.info
    key_exchange:
      status: not-applicable
      algorithm: null
      since_version: null
      note: Unmarshal decodes the supplied bytes into Go values.
      sources:
        - url: https://raw.githubusercontent.com/yaml/go-yaml/c3552c15f996075a7634df5159d9161c67bf3d76/yaml.go
          title: Go YAML v3.0.4 decoding
          published: null
          accessed: 2026-12-29
          quote: func Unmarshal(in []byte, out interface{}) (err error)
    signatures:
      status: not-applicable
      algorithm: null
      since_version: null
      note: Marshal serializes a supplied Go value as YAML.
      sources:
        - url: https://raw.githubusercontent.com/yaml/go-yaml/c3552c15f996075a7634df5159d9161c67bf3d76/yaml.go
          title: Go YAML v3.0.4 encoding
          published: null
          accessed: 2026-12-29
          quote: Marshal serializes the value provided into a YAML document.
    applicability:
      value: not-applicable
      reason_code: no-network-no-public-key
      reason: The library converts between Go data structures and YAML documents locally.
    summary: The library reads and writes YAML using data supplied by the caller. Only tests import check.v1.
    dependencies:
      - target: go/gopkg.in/check.v1
        constraint: v0.0.0-20161208181325-20d25e280405
        source: https://proxy.golang.org/go.yaml.in/yaml/v3/@v/v3.0.4.mod
        usage: runtime
        basis: declared
        phase: build
        scope: Only module tests import check.v1.
  - version: v3.0.5
    registry: go/go.yaml.in/yaml/v3
    released: 2026-07-26
    source: https://proxy.golang.org/go.yaml.in/yaml/v3/@v/v3.0.5.info
    key_exchange:
      status: not-applicable
      algorithm: null
      since_version: null
      note: Unmarshal decodes the supplied bytes into Go values.
      sources:
        - url: https://raw.githubusercontent.com/yaml/go-yaml/e16c7af9361b241fa02d91582fb59ce4954d8afc/yaml.go
          title: Go YAML v3.0.5 decoding
          published: null
          accessed: 2026-12-29
          quote: func Unmarshal(in []byte, out interface{}) (err error)
    signatures:
      status: not-applicable
      algorithm: null
      since_version: null
      note: Marshal serializes a supplied Go value as YAML.
      sources:
        - url: https://raw.githubusercontent.com/yaml/go-yaml/e16c7af9361b241fa02d91582fb59ce4954d8afc/yaml.go
          title: Go YAML v3.0.5 encoding
          published: null
          accessed: 2026-12-29
          quote: Marshal serializes the value provided into a YAML document.
    applicability:
      value: not-applicable
      reason_code: no-network-no-public-key
      reason: The library converts between Go data structures and YAML documents locally.
    summary: The library reads and writes YAML using data supplied by the caller. The module declares no external requirements.
    dependencies: []
  - version: v3.0.6
    registry: go/go.yaml.in/yaml/v3
    released: 2026-10-13
    source: https://proxy.golang.org/go.yaml.in/yaml/v3/@v/v3.0.6.info
    key_exchange:
      status: not-applicable
      algorithm: null
      since_version: null
      note: Unmarshal decodes the supplied bytes into Go values.
      sources:
        - url: https://raw.githubusercontent.com/yaml/go-yaml/5a62aba63b773192cd10ab954e21e143d7b00c7a/yaml.go
          title: Go YAML v3.0.6 decoding
          published: null
          accessed: 2026-12-29
          quote: func Unmarshal(in []byte, out interface{}) (err error)
    signatures:
      status: not-applicable
      algorithm: null
      since_version: null
      note: Marshal serializes a supplied Go value as YAML.
      sources:
        - url: https://raw.githubusercontent.com/yaml/go-yaml/5a62aba63b773192cd10ab954e21e143d7b00c7a/yaml.go
          title: Go YAML v3.0.6 encoding
          published: null
          accessed: 2026-12-29
          quote: Marshal serializes the value provided into a YAML document.
    applicability:
      value: not-applicable
      reason_code: no-network-no-public-key
      reason: The library converts between Go data structures and YAML documents locally.
    summary: The library reads and writes YAML using data supplied by the caller. The module declares no external requirements.
    dependencies: []
---

No public-key cryptography in the package’s documented role.
