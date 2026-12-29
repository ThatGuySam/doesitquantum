---
schema_version: 3
description: The Kubernetes JSON library decodes JSON into Go values while preserving case and integer values.
description_source: https://raw.githubusercontent.com/kubernetes-sigs/json/11ed52e25bc54a7f82ea4f9e1fa06b9ebc147da8/README.md
latest_known_version: v0.0.0-20260909141634-11ed52e25bc5
latest_known_version_source: https://proxy.golang.org/sigs.k8s.io/json/@latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: JSON decoding operates on caller-supplied data without network connections or public-key operations.
aliases: []
registry: go/sigs.k8s.io/json
id: sigs.k8s.io/json
name: sigs.k8s.io/json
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
    - url: https://raw.githubusercontent.com/kubernetes-sigs/json/11ed52e25bc54a7f82ea4f9e1fa06b9ebc147da8/README.md
      title: sigs.k8s.io/json v0.0.0-20260909141634-11ed52e25bc5 README
      published: null
      accessed: 2026-12-28
      quote: It provides case-sensitive, integer-preserving JSON unmarshaling functions based on `encoding/json` `Unmarshal()`.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/kubernetes-sigs/json/11ed52e25bc54a7f82ea4f9e1fa06b9ebc147da8/README.md
      title: sigs.k8s.io/json v0.0.0-20260909141634-11ed52e25bc5 README
      published: null
      accessed: 2026-12-28
      quote: It provides case-sensitive, integer-preserving JSON unmarshaling functions based on `encoding/json` `Unmarshal()`.
summary: Decoding JSON involves neither key exchange nor digital signatures.
last_verified: 2026-12-29
confidence: primary
upstream_url: https://github.com/kubernetes-sigs/json
dependencies: []
---

Decoding JSON involves neither key exchange nor digital signatures.

The caller controls the source of the input bytes.
