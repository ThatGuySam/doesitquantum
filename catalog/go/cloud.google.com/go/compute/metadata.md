---
schema_version: 3
description: "Go programs use this library to read instance metadata from the Google Cloud metadata service."
description_source: https://raw.githubusercontent.com/googleapis/google-cloud-go/compute/metadata/v0.10.0/compute/metadata/README.md
latest_known_version: v0.10.0
latest_known_version_source: https://proxy.golang.org/cloud.google.com/go/compute/metadata/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-10
applicability:
  value: not-applicable
  reason_code: local-only
  reason: The package sends plain HTTP to the instance metadata service in its documented configuration.
aliases: []
registry: go/cloud.google.com/go/compute/metadata
id: cloud.google.com/go/compute/metadata
name: cloud.google.com/go/compute/metadata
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
  sources:
    - url: https://raw.githubusercontent.com/googleapis/google-cloud-go/compute/metadata/v0.10.0/compute/metadata/metadata.go
      title: Compute Engine Go metadata v0.10.0 request URL
      published: null
      accessed: 2026-12-10
      quote: u := "http://" + host + "/computeMetadata/v1/" + suffix
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/googleapis/google-cloud-go/compute/metadata/v0.10.0/compute/metadata/metadata.go
      title: Compute Engine Go metadata v0.10.0 request URL
      published: null
      accessed: 2026-12-10
      quote: u := "http://" + host + "/computeMetadata/v1/" + suffix
summary: The Go metadata client constructs HTTP URLs for Compute Engine instance metadata requests.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/googleapis/google-cloud-go
dependencies:
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/compute/metadata/@v/v0.10.0.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.46.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/compute/metadata/@v/v0.10.0.mod
    basis: declared
---

The Go metadata client constructs HTTP URLs for Compute Engine instance metadata requests.
