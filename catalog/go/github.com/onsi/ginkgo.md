---
schema_version: 3
description: Ginkgo is a Go testing framework for writing executable specifications.
description_source: https://raw.githubusercontent.com/onsi/ginkgo/v2.41.0/README.md
latest_known_version: v2.41.2
latest_known_version_source: https://proxy.golang.org/github.com/onsi/ginkgo/v2/@latest
latest_known_version_checked: 2027-01-02
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases:
  - go/github.com/onsi/ginkgo/v2
registry: go/github.com/onsi/ginkgo/v2
dependencies:
  - target: go/github.com/Masterminds/semver/v3
    constraint: v3.5.0
    usage: runtime
    source: https://proxy.golang.org/github.com/onsi/ginkgo/v2/@v/v2.41.1.mod
    basis: declared
  - target: go/github.com/gkampitakis/go-snaps
    constraint: v0.5.26
    usage: runtime
    source: https://proxy.golang.org/github.com/onsi/ginkgo/v2/@v/v2.41.1.mod
    basis: declared
  - target: go/github.com/go-logr/logr
    constraint: v1.4.4
    usage: runtime
    source: https://proxy.golang.org/github.com/onsi/ginkgo/v2/@v/v2.41.1.mod
    basis: declared
  - target: go/github.com/go-task/slim-sprig/v3
    constraint: v3.0.0
    usage: runtime
    source: https://proxy.golang.org/github.com/onsi/ginkgo/v2/@v/v2.41.1.mod
    basis: declared
  - target: go/github.com/google/pprof
    constraint: v0.0.0-20261226191747-6a9d7e0fa8d5
    usage: runtime
    source: https://proxy.golang.org/github.com/onsi/ginkgo/v2/@v/v2.41.1.mod
    basis: declared
  - target: go/github.com/joshdk/go-junit
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/github.com/onsi/ginkgo/v2/@v/v2.41.1.mod
    basis: declared
  - target: go/github.com/mfridman/tparse
    constraint: v0.20.1
    usage: runtime
    source: https://proxy.golang.org/github.com/onsi/ginkgo/v2/@v/v2.41.1.mod
    basis: declared
  - target: go/github.com/onsi/gomega
    constraint: v1.47.7
    usage: runtime
    source: https://proxy.golang.org/github.com/onsi/ginkgo/v2/@v/v2.41.1.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.51.0
    usage: runtime
    source: https://proxy.golang.org/github.com/onsi/ginkgo/v2/@v/v2.41.1.mod
    basis: declared
  - target: go/golang.org/x/tools
    constraint: v0.54.0
    usage: runtime
    source: https://proxy.golang.org/github.com/onsi/ginkgo/v2/@v/v2.41.1.mod
    basis: declared
id: github.com/onsi/ginkgo
name: Ginkgo
kind: package
ecosystem: go
vendor: onsi
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/onsi/ginkgo
      title: onsi/ginkgo repository description
      published: null
      accessed: 2026-12-03
      quote: A Modern Testing Framework for Go
    - url: https://proxy.golang.org/github.com/onsi/ginkgo/v2/@v/v2.40.0.info
      title: Ginkgo v2 release on the Go module proxy
      published: null
      accessed: 2026-12-29
      quote: "\"Version\":\"v2.40.0\""
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/onsi/ginkgo
      title: onsi/ginkgo repository description
      published: null
      accessed: 2026-12-03
      quote: A Modern Testing Framework for Go
summary: No public-key cryptography in the package’s documented role.
last_verified: 2026-12-22
confidence: primary
versions:
  - version: v1.16.5
    released: 2021-10-11
    source: https://proxy.golang.org/github.com/onsi/ginkgo/@v/v1.16.5.info
    key_exchange:
      status: not-applicable
      since_version: null
      algorithm: null
      note: ""
      sources:
        - url: https://github.com/onsi/ginkgo
          title: onsi/ginkgo repository description
          published: null
          accessed: 2026-12-03
          quote: A Modern Testing Framework for Go
    signatures:
      status: not-applicable
      since_version: null
      algorithm: null
      note: ""
      sources:
        - url: https://github.com/onsi/ginkgo
          title: onsi/ginkgo repository description
          published: null
          accessed: 2026-12-03
          quote: A Modern Testing Framework for Go
    summary: No public-key cryptography in the package’s documented role.
    registry: go/github.com/onsi/ginkgo
    dependencies:
      - target: go/github.com/go-task/slim-sprig
        constraint: v0.0.0-20210107165309-348f09dbbbc0
        usage: possible
        source: https://proxy.golang.org/github.com/onsi/ginkgo/@v/v1.16.5.mod
      - target: go/github.com/nxadm/tail
        constraint: v1.4.8
        usage: possible
        source: https://proxy.golang.org/github.com/onsi/ginkgo/@v/v1.16.5.mod
      - target: go/github.com/onsi/gomega
        constraint: v1.10.1
        usage: possible
        source: https://proxy.golang.org/github.com/onsi/ginkgo/@v/v1.16.5.mod
      - target: go/golang.org/x/sys
        constraint: v0.0.0-20210112080510-489259a85091
        usage: possible
        source: https://proxy.golang.org/github.com/onsi/ginkgo/@v/v1.16.5.mod
      - target: go/golang.org/x/tools
        constraint: v0.0.0-20201224043029-2b0845dc783e
        usage: possible
        source: https://proxy.golang.org/github.com/onsi/ginkgo/@v/v1.16.5.mod
    applicability:
      value: applicable
      reason_code: dependency
      reason: A documented dependency provides network or public-key operations.
  - version: v2.35.0
    released: 2026-12-01
    source: https://proxy.golang.org/github.com/onsi/ginkgo/v2/@v/v2.35.0.info
    key_exchange:
      status: not-applicable
      since_version: null
      algorithm: null
      note: ""
      sources:
        - url: https://github.com/onsi/ginkgo
          title: onsi/ginkgo repository description
          published: null
          accessed: 2026-12-03
          quote: A Modern Testing Framework for Go
    signatures:
      status: not-applicable
      since_version: null
      algorithm: null
      note: ""
      sources:
        - url: https://github.com/onsi/ginkgo
          title: onsi/ginkgo repository description
          published: null
          accessed: 2026-12-03
          quote: A Modern Testing Framework for Go
    summary: No public-key cryptography in the package’s documented role.
    registry: go/github.com/onsi/ginkgo/v2
    dependencies:
      - target: go/github.com/gkampitakis/go-snaps
        constraint: v0.5.15
        usage: possible
        source: https://proxy.golang.org/github.com/onsi/ginkgo/v2/@v/v2.35.0.mod
      - target: go/github.com/go-logr/logr
        constraint: v1.4.3
        usage: possible
        source: https://proxy.golang.org/github.com/onsi/ginkgo/v2/@v/v2.35.0.mod
      - target: go/github.com/go-task/slim-sprig/v3
        constraint: v3.0.0
        usage: possible
        source: https://proxy.golang.org/github.com/onsi/ginkgo/v2/@v/v2.35.0.mod
      - target: go/github.com/google/pprof
        constraint: v0.0.0-20260402051712-545e8a4df936
        usage: possible
        source: https://proxy.golang.org/github.com/onsi/ginkgo/v2/@v/v2.35.0.mod
      - target: go/github.com/joshdk/go-junit
        constraint: v1.0.0
        usage: possible
        source: https://proxy.golang.org/github.com/onsi/ginkgo/v2/@v/v2.35.0.mod
      - target: go/github.com/Masterminds/semver/v3
        constraint: v3.4.0
        usage: possible
        source: https://proxy.golang.org/github.com/onsi/ginkgo/v2/@v/v2.35.0.mod
      - target: go/github.com/mfridman/tparse
        constraint: v0.18.0
        usage: possible
        source: https://proxy.golang.org/github.com/onsi/ginkgo/v2/@v/v2.35.0.mod
      - target: go/github.com/onsi/gomega
        constraint: v1.40.0
        usage: possible
        source: https://proxy.golang.org/github.com/onsi/ginkgo/v2/@v/v2.35.0.mod
      - target: go/golang.org/x/sys
        constraint: v0.43.0
        usage: possible
        source: https://proxy.golang.org/github.com/onsi/ginkgo/v2/@v/v2.35.0.mod
      - target: go/golang.org/x/tools
        constraint: v0.44.0
        usage: possible
        source: https://proxy.golang.org/github.com/onsi/ginkgo/v2/@v/v2.35.0.mod
    applicability:
      value: applicable
      reason_code: dependency
      reason: A documented dependency provides network or public-key operations.
---

No public-key cryptography in the package’s documented role.
