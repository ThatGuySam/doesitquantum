---
schema_version: 3
description: "This Go library applies JSON Patch and JSON Merge Patch operations to documents."
description_source: https://raw.githubusercontent.com/evanphx/json-patch/v0.5.2/README.md
latest_known_version: v0.5.2
latest_known_version_source: https://proxy.golang.org/github.com/evanphx/json-patch/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package applies JSON Patch and JSON Merge Patch operations locally.
aliases: []
registry: go/github.com/evanphx/json-patch
id: github.com/evanphx/json-patch
name: github.com/evanphx/json-patch
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The package applies JSON Patch and JSON Merge Patch operations locally.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/evanphx/json-patch
dependencies:
  - target: go/github.com/jessevdk/go-flags
    constraint: v1.4.0
    usage: runtime
    source: https://proxy.golang.org/github.com/evanphx/json-patch/@v/v0.5.2.mod
    basis: declared
  - target: go/github.com/pkg/errors
    constraint: v0.9.1
    usage: runtime
    source: https://proxy.golang.org/github.com/evanphx/json-patch/@v/v0.5.2.mod
    basis: declared
versions:
  - version: v4.13.0
    registry: go/gopkg.in/evanphx/json-patch.v4
    released: 2025-01-28
    source: https://proxy.golang.org/gopkg.in/evanphx/json-patch.v4/@v/v4.13.0.info
    key_exchange:
      status: not-applicable
      algorithm: null
      since_version: null
      note: Apply accepts and returns a byte slice.
      sources:
        - url: https://raw.githubusercontent.com/evanphx/json-patch/84a4bb100ade42a86fce2647c95a7dbcbf569cb2/patch.go
          title: JSON Patch v4.13.0 patch application
          published: null
          accessed: 2026-12-29
          quote: func (p Patch) Apply(doc []byte) ([]byte, error)
    signatures:
      status: not-applicable
      algorithm: null
      since_version: null
      note: MergePatch returns the patched JSON document.
      sources:
        - url: https://raw.githubusercontent.com/evanphx/json-patch/84a4bb100ade42a86fce2647c95a7dbcbf569cb2/merge.go
          title: JSON Patch v4.13.0 merge patch
          published: null
          accessed: 2026-12-29
          quote: func MergePatch(docData, patchData []byte) ([]byte, error)
        - url: https://raw.githubusercontent.com/evanphx/json-patch/84a4bb100ade42a86fce2647c95a7dbcbf569cb2/cmd/json-patch/main.go
          title: JSON Patch v4.13.0 command-line imports
          published: null
          accessed: 2026-12-29
          quote: flags "github.com/jessevdk/go-flags"
    applicability:
      value: not-applicable
      reason_code: no-network-no-public-key
      reason: The library applies patch operations to JSON documents in memory.
    summary: The v4 library applies JSON Patch and Merge Patch to byte slices. The release has no go.mod. Its command-line package imports go-flags without a version pin.
---

The package applies JSON Patch and JSON Merge Patch operations locally.
