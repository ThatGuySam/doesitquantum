---
schema_version: 3
description: "The OCI Image Specification defines the format of container images."
description_source: https://raw.githubusercontent.com/opencontainers/image-spec/v1.1.1/README.md
latest_known_version: v1.1.1
latest_known_version_source: https://proxy.golang.org/github.com/opencontainers/image-spec/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package defines OCI image formats and types for use by image tooling.
aliases: []
registry: go/github.com/opencontainers/image-spec
id: github.com/opencontainers/image-spec
name: github.com/opencontainers/image-spec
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
summary: The package defines OCI image formats and types for use by image tooling.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/opencontainers/image-spec
dependencies:
  - target: go/github.com/opencontainers/go-digest
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/github.com/opencontainers/image-spec/@v/v1.1.1.mod
    basis: declared
  - target: go/github.com/russross/blackfriday
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/github.com/opencontainers/image-spec/@v/v1.1.1.mod
    basis: declared
  - target: go/github.com/santhosh-tekuri/jsonschema/v5
    constraint: v5.3.1
    usage: runtime
    source: https://proxy.golang.org/github.com/opencontainers/image-spec/@v/v1.1.1.mod
    basis: declared
---

The package defines OCI image formats and types for use by image tooling.
