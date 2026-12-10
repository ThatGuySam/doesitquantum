---
schema_version: 3
description: Package retryablehttp provides a familiar HTTP client interface with automatic retries and exponential backoff.
description_source: https://pkg.go.dev/github.com/hashicorp/go-retryablehttp
latest_known_version: v0.7.8
latest_known_version_source: https://proxy.golang.org/github.com/hashicorp/go-retryablehttp/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: HTTP client with retries; TLS via net/http and crypto/tls.
aliases: []
registry: go/github.com/hashicorp/go-retryablehttp
id: github.com/hashicorp/go-retryablehttp
name: github.com/hashicorp/go-retryablehttp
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
summary: HTTP client with retries; TLS via net/http and crypto/tls.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/hashicorp/go-retryablehttp
dependencies:
  - target: go/github.com/hashicorp/go-cleanhttp
    constraint: v0.5.2
    usage: runtime
    source: https://proxy.golang.org/github.com/hashicorp/go-retryablehttp/@v/v0.7.8.mod
    basis: declared
  - target: go/github.com/hashicorp/go-hclog
    constraint: v1.6.3
    usage: runtime
    source: https://proxy.golang.org/github.com/hashicorp/go-retryablehttp/@v/v0.7.8.mod
    basis: declared
---

HTTP client with retries; TLS via net/http and crypto/tls.
