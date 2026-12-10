---
schema_version: 3
description: The Chromium network stack uses BoringSSL to handle TLS.
description_source: https://new.chromium.org/developers/design-documents/network-stack/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The Chromium network stack uses BoringSSL to handle TLS.
aliases: []
id: chromium
name: Chromium browser networking
kind: software
ecosystem: tool
vendor: Chromium project
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  algorithm: null
  note: Chromium configures TLS groups for the embedded BoringSSL build. The Chromium line, application policy and peer determine the result.
  since_version: null
  sources:
    - url: https://new.chromium.org/developers/design-documents/network-stack/
      title: Chromium browser networking upstream source
      published: null
      accessed: 2026-12-10
      quote: uses BoringSSL to handle the TLS connection logic
signatures:
  status: unknown
  algorithm: null
  note: The bundled BoringSSL build and Chromium TLS configuration determine which signature schemes can be used.
  since_version: null
  sources:
    - url: https://new.chromium.org/developers/design-documents/network-stack/
      title: Chromium browser networking upstream source
      published: null
      accessed: 2026-12-10
      quote: uses BoringSSL to handle the TLS connection logic
summary: The Chromium network stack uses BoringSSL to handle TLS.
last_verified: 2026-12-10
confidence: primary
dependencies:
  - target: tool/boringssl
    basis: declared
    phase: runtime
    usage: possible
    constraint: BoringSSL built into the installed Chromium line, using Chromium TLS policy
    source: https://new.chromium.org/developers/design-documents/network-stack/
---

The Chromium network stack uses BoringSSL to handle TLS.
