---
schema_version: 3
description: Package appengine provides basic functionality for Google App Engine.
description_source: https://packages.ecosyste.ms/api/v1/registries/proxy.golang.org/packages?sort=dependent_packages_count&order=desc&per_page=100&page=1
latest_known_version: v1.6.8
latest_known_version_source: https://proxy.golang.org/google.golang.org/appengine/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The module includes URL Fetch helpers that use the App Engine runtime to make HTTP requests.
aliases: []
registry: go/google.golang.org/appengine
id: google.golang.org/appengine
name: google.golang.org/appengine
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The module includes URL Fetch helpers that use the App Engine runtime to make HTTP requests.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/golang/appengine
dependencies:
  - target: go/github.com/golang/protobuf
    constraint: v1.5.2
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/appengine/@v/v1.6.8.mod
    basis: declared
  - target: go/golang.org/x/text
    constraint: v0.3.8
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/appengine/@v/v1.6.8.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.26.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/appengine/@v/v1.6.8.mod
    basis: declared
---

The module includes URL Fetch helpers that use the App Engine runtime to make HTTP requests.
