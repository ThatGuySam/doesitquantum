---
schema_version: 3
description: Brave is a web browser with built-in controls for online tracking.
description_source: https://brave.com/download/
latest_known_version: v1.101.63
latest_known_version_source: https://api.github.com/repos/brave/brave-browser/releases/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "brave"
name: "Brave Browser"
kind: "app"
ecosystem: "tool"
vendor: "Brave Software"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "inherits from: chromium 131 on desktop; 1.73.86 was a prerelease, 1.73.89 is a verified stable build with Chromium 131; threshold inferred from engine."
  sources:
    - url: "https://api.github.com/repos/brave/brave-browser/releases/tags/v1.73.89"
      title: "api.github.com/repos/brave/brave-browser/releases/tags/v1.73.89"
      published: "2024-11-13"
      accessed: "2026-12-03"
      quote: "Release v1.73.89 (Chromium 131.0.6778.69)"
    - url: "https://security.googleblog.com/2024/09/a-new-path-for-kyber-on-web.html"
      title: "Google Online Security Blog: A new path for Kyber on the web"
      published: "2024-09-13"
      accessed: "2026-12-03"
      quote: "Chrome will offer a key share prediction for hybrid ML-KEM"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The release’s TLS signature selection and matching credentials were not established."
  sources: []
summary: "Check the embedded Chromium revision and the negotiated group."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: outbound-https
scope_sources:
  - id: brave-131-engine
    url: https://api.github.com/repos/brave/brave-browser/releases/tags/v1.73.89
    title: api.github.com/repos/brave/brave-browser/releases/tags/v1.73.89
    quote: Release v1.73.89 (Chromium 131.0.6778.69)
    published: 2024-11-13
    accessed: 2026-12-03
  - id: chrome-mlkem-offer
    url: https://security.googleblog.com/2024/09/a-new-path-for-kyber-on-web.html
    title: "Google Online Security Blog: A new path for Kyber on the web"
    quote: Chrome will offer a key share prediction for hybrid ML-KEM
    published: 2024-09-13
    accessed: 2026-12-03
scopes:
  - id: outbound-https
    label: Outbound HTTPS
    operation: tls
    plane: data
    applies_when: Brave desktop 1.73.89 with bundled Chromium 131.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - brave-131-engine
      - chrome-mlkem-offer
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        basis: primary
        source_refs:
          - brave-131-engine
          - chrome-mlkem-offer
        note: Brave documents its bundled Chromium 131. The cited key-share policy applies to Chrome. Brave’s own effective default for this build still needs direct evidence.
        since_version: 1.73.89
        algorithm: null
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check the embedded Chromium revision and the negotiated group.
