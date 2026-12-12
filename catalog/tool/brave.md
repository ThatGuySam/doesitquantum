---
schema_version: 3
description: Brave is a web browser with built-in controls for online tracking.
description_source: https://brave.com/download/
latest_known_version: v1.101.63
latest_known_version_source: https://api.github.com/repos/brave/brave-browser/releases/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-11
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
  status: pq-opt-in
  since_version: null
  algorithm: ML-DSA-44/65/87
  note: Brave 1.101.63 uses Chromium 159.0.8154.59, whose TLS verifier advertises ML-DSA-44/65/87 without a browser flag. Using PQ server authentication requires an explicitly provisioned compatible ML-DSA server certificate and a chain trusted by the client. Classical signatures remain eligible. This covers non-iOS TLS. Brave documents that iOS delegates to Apple’s TLS stack, whose signature status is unverified.
  sources:
    - url: https://github.com/brave/brave-browser/wiki/TLS-Policy
      title: Brave TLS policy
      published: null
      accessed: 2026-12-11
      quote: On all platforms except iOS, we currently use the upstream Chromium implementation unmodified.
    - url: https://api.github.com/repos/brave/brave-browser/releases/tags/v1.101.63
      title: Brave v1.101.63 release
      published: null
      accessed: 2026-12-11
      quote: Release v1.101.63 (Chromium 159.0.8154.59)
    - url: https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/net/socket/ssl_client_socket_impl.cc?format=TEXT
      title: Chromium 159.0.8154.59 SSL client
      published: null
      accessed: 2026-12-11
      quote: SSL_SIGN_ML_DSA_44, SSL_SIGN_ML_DSA_65, SSL_SIGN_ML_DSA_87,
summary: Brave desktop 1.73.89 bundles Chromium 131. Hybrid key exchange is inferred from Chromium’s default. Direct confirmation for that Brave build is missing. ML-DSA verification on 1.101.63 requires a compatible certificate.
last_verified: 2026-12-11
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
  - id: search-signatures-1
    url: https://github.com/brave/brave-browser/wiki/TLS-Policy
    title: Brave TLS policy
    published: null
    accessed: 2026-12-11
    quote: On all platforms except iOS, we currently use the upstream Chromium implementation unmodified.
  - id: search-signatures-2
    url: https://api.github.com/repos/brave/brave-browser/releases/tags/v1.101.63
    title: Brave v1.101.63 release
    published: null
    accessed: 2026-12-11
    quote: Release v1.101.63 (Chromium 159.0.8154.59)
  - id: search-signatures-3
    url: https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/net/socket/ssl_client_socket_impl.cc?format=TEXT
    title: Chromium 159.0.8154.59 SSL client
    published: null
    accessed: 2026-12-11
    quote: SSL_SIGN_ML_DSA_44, SSL_SIGN_ML_DSA_65, SSL_SIGN_ML_DSA_87,
scopes:
  - id: outbound-https
    label: Outbound HTTPS
    operation: tls
    plane: data
    applies_when: Brave desktop 1.73.89 bundles Chromium 131. Hybrid key exchange is inferred from Chromium’s default. Direct confirmation for that Brave build is missing. ML-DSA verification on 1.101.63 requires a compatible certificate.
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
  - id: chromium-https
    label: Brave HTTPS on non-iOS builds
    operation: tls
    plane: data
    roles:
      - client
    applies_when: Chromium advertises ML-DSA without a flag. A trusted compatible ML-DSA server credential must be provisioned.
    role_coverage: complete
    role_source_refs:
      - search-signatures-1
      - search-signatures-2
      - search-signatures-3
    claims:
      - role: client
        capability: signatures
        status: pq-opt-in
        note: Chromium advertises ML-DSA without a flag. A trusted compatible ML-DSA server credential must be provisioned.
        basis: primary
        since_version: null
        algorithm: ML-DSA-44/65/87
        source_refs:
          - search-signatures-1
          - search-signatures-2
          - search-signatures-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Brave desktop 1.73.89 bundles Chromium 131. Hybrid key exchange is inferred from Chromium’s default. Direct confirmation for that Brave build is missing. ML-DSA verification on 1.101.63 requires a compatible certificate.
