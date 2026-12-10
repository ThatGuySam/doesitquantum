---
schema_version: 3
description: Package wmi provides a WQL interface for WMI on Windows.
description_source: https://packages.ecosyste.ms/api/v1/registries/proxy.golang.org/packages?sort=dependent_packages_count&order=desc&per_page=100&page=2
latest_known_version: v1.2.1
latest_known_version_source: https://proxy.golang.org/github.com/!stack!exchange/wmi/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The package can query local or remote WMI providers through Windows COM.
aliases: []
registry: go/github.com/StackExchange/wmi
id: github.com/StackExchange/wmi
name: github.com/StackExchange/wmi
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: no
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
summary: The package can query local or remote WMI providers through Windows COM.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/StackExchange/wmi
dependencies:
  - target: go/github.com/go-ole/go-ole
    constraint: v1.2.5
    usage: runtime
    source: https://proxy.golang.org/github.com/!stack!exchange/wmi/@v/v1.2.1.mod
    basis: declared
---

The package can query local or remote WMI providers through Windows COM.
