---
schema_version: 3
description: Back end adapter for idna.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 1.2.2
latest_known_version_source: https://index.crates.io/id/na/idna_adapter
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Adapter selecting the Unicode backend for the idna crate; pure computation.
aliases: []
registry: crates/idna_adapter
id: idna_adapter
name: idna_adapter
kind: package
ecosystem: crates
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
summary: Adapter selecting the Unicode backend for the idna crate; pure computation.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/hsivonen/idna_adapter
dependencies:
  - target: crates/icu_normalizer
    constraint: ^2.2
    usage: runtime
    source: https://index.crates.io/id/na/idna_adapter
    basis: declared
    phase: runtime
  - target: crates/icu_properties
    constraint: ^2.2
    usage: runtime
    source: https://index.crates.io/id/na/idna_adapter
    basis: declared
    phase: runtime
---

Adapter selecting the Unicode backend for the idna crate; pure computation.
