---
schema_version: 3
description: The conv package converts Go values between strings, numbers and pointers.
description_source: https://raw.githubusercontent.com/go-openapi/swag/4369ad6a8582cef65154973091f1d9b0e9ccb2a9/conv/doc.go
latest_known_version: v0.32.0
latest_known_version_source: https://proxy.golang.org/github.com/go-openapi/swag/conv/@latest
latest_known_version_checked: 2027-01-01
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The conversion helpers format numbers and convert between values and pointers in memory.
aliases: []
registry: go/github.com/go-openapi/swag/conv
id: github.com/go-openapi/swag/conv
name: go-openapi swag conv
kind: package
ecosystem: go
vendor: go-openapi
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  note: The package converts local values and their string representations.
  since_version: null
  algorithm: null
  sources:
    - url: https://raw.githubusercontent.com/go-openapi/swag/4369ad6a8582cef65154973091f1d9b0e9ccb2a9/conv/doc.go
      title: go-openapi numeric conversion v0.31.0
      published: null
      accessed: 2026-12-29
      quote: |-
        // The Convert and Format families of functions are essentially a shorthand to [strconv] functions,
        // using the decimal representation of numbers.
signatures:
  status: not-applicable
  note: The pointer helpers transform values in memory.
  since_version: null
  algorithm: null
  sources:
    - url: https://raw.githubusercontent.com/go-openapi/swag/4369ad6a8582cef65154973091f1d9b0e9ccb2a9/conv/doc.go
      title: go-openapi pointer conversion v0.31.0
      published: null
      accessed: 2026-12-29
      quote: |-
        //   - from pointer to value ([Value]) and reciprocally ([Pointer])
        //   - from slice of values to slice of pointers ([PointerSlice]) and reciprocally ([ValueSlice])
        //   - from map of values to map of pointers ([PointerMap]) and reciprocally ([ValueMap])
summary: These helpers use Go string conversion functions and work with pointers, slices and maps. The declared test dependencies support the module’s own tests.
last_verified: 2026-12-29
confidence: primary
upstream_url: https://github.com/go-openapi/swag/tree/4369ad6a8582cef65154973091f1d9b0e9ccb2a9/conv
dependencies:
  - target: go/github.com/go-openapi/swag/typeutils
    constraint: v0.31.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/swag/conv/@v/v0.31.0.mod
    basis: declared
    phase: build
    scope: Imported only by module tests.
  - target: go/github.com/go-openapi/testify/v2
    constraint: v2.9.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/swag/conv/@v/v0.31.0.mod
    basis: declared
    phase: build
    scope: Imported only by module tests.
---

These helpers use Go string conversion functions and work with pointers, slices and maps. The declared test dependencies support the module’s own tests.
