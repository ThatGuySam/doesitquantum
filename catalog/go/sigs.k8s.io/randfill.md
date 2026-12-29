---
schema_version: 3
description: Randfill populates Go objects with random values for testing.
description_source: https://raw.githubusercontent.com/kubernetes-sigs/randfill/1b6128de8ceabf6d20c4d81d770bf439c1494960/README.md
latest_known_version: v1.0.0
latest_known_version_source: https://proxy.golang.org/sigs.k8s.io/randfill/@latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The library fills Go objects in memory without a network request or public-key operation.
aliases: []
registry: go/sigs.k8s.io/randfill
id: sigs.k8s.io/randfill
name: sigs.k8s.io/randfill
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
    - url: https://raw.githubusercontent.com/kubernetes-sigs/randfill/1b6128de8ceabf6d20c4d81d770bf439c1494960/README.md
      title: sigs.k8s.io/randfill v1.0.0 README
      published: null
      accessed: 2026-12-28
      quote: randfill is a library for populating go objects with random values.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/kubernetes-sigs/randfill/1b6128de8ceabf6d20c4d81d770bf439c1494960/README.md
      title: sigs.k8s.io/randfill v1.0.0 README
      published: null
      accessed: 2026-12-28
      quote: randfill is a library for populating go objects with random values.
summary: Generating test values in memory involves neither key exchange nor digital signing.
last_verified: 2026-12-29
confidence: primary
upstream_url: https://github.com/kubernetes-sigs/randfill
dependencies: []
---

Generating test values in memory involves neither key exchange nor digital signing.

The Kubernetes project maintains this fork of the archived gofuzz library. Applications supply the objects to fill.
