---
schema_version: 3
description: Brave is a web browser with built-in controls for online tracking.
description_source: https://brave.com/download/
latest_known_version: v1.102.74
latest_known_version_source: https://github.com/brave/brave-browser/releases.atom
latest_known_version_checked: 2026-12-31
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
  note: "Desktop. Brave says it uses upstream Chromium’s TLS implementation unmodified on all platforms except iOS. 1.73.89 is the first stable build on Chromium 131, which turns hybrid ML-KEM on by default for desktop; 1.73.86 was a prerelease. On iOS the operating system handles TLS."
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
  requires: [private-pki]
  since_version: null
  algorithm: ML-DSA-44/65/87
  note: "Brave 1.101.63 uses Chromium 159.0.8154.59. For HTTPS over TCP outside iOS, the TLS verifier offers ML-DSA-44/65/87 without a browser flag. The server needs an ML-DSA credential and a chain to a privately installed trust anchor. Chromium does not add local trust for QUIC. Classical signatures remain eligible. Brave delegates iOS TLS to Apple, whose signature status is unverified."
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
    - url: "https://raw.githubusercontent.com/chromium/chromium/159.0.8154.59/net/socket/ssl_client_socket_impl.cc"
      title: "Chromium 159.0.8154.59 TLS client verification preferences"
      published: null
      accessed: "2026-12-28"
      quote: "static const uint16_t kVerifyPrefs[] = { SSL_SIGN_ML_DSA_44, SSL_SIGN_ML_DSA_65, SSL_SIGN_ML_DSA_87,"
    - url: "https://raw.githubusercontent.com/googlechrome/chromerootprogram/1c4ec2556c0c61ad654f963fb37f68fe8f14d8b6/content/cqrp/testing.md"
      title: "Chrome Root Program ML-DSA testing guidance"
      published: null
      accessed: "2026-12-28"
      quote: "Chrome supports ML-DSA in private PKI hierarchies, making it possible to test non-MTC post-quantum X.509 certificates locally or within enterprise environments."
    - url: "https://raw.githubusercontent.com/chromium/chromium/159.0.8154.59/net/data/ssl/chrome_root_store/faq.md"
      title: "Chromium 159.0.8154.59 local trust rules"
      published: null
      accessed: "2026-12-28"
      quote: "For TLS connections relying on the Transmission Control Protocol (TCP), the\nChrome Certificate Verifier considers local trust decisions for both adding and\nremoving trust."
summary: "Brave desktop prefers hybrid key exchange from 1.73.89. For ML-DSA server authentication in 1.101.63, use HTTPS over TCP with a privately trusted chain. iOS uses Apple’s TLS stack."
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
    url: "https://raw.githubusercontent.com/chromium/chromium/159.0.8154.59/net/socket/ssl_client_socket_impl.cc"
    title: "Chromium 159.0.8154.59 TLS client verification preferences"
    published: null
    accessed: "2026-12-28"
    quote: "static const uint16_t kVerifyPrefs[] = { SSL_SIGN_ML_DSA_44, SSL_SIGN_ML_DSA_65, SSL_SIGN_ML_DSA_87,"
  - id: brave-upstream-tls
    url: https://github.com/brave/brave-browser/wiki/TLS-Policy
    title: Brave browser wiki · TLS Policy
    published: null
    accessed: 2026-12-13
    quote: On all platforms except iOS, we currently use the upstream Chromium implementation unmodified.
  - id: chromium-131-mlkem
    url: https://chromium.googlesource.com/chromium/src/+/refs/tags/131.0.6778.69/net/base/features.cc?format=TEXT
    title: Chromium 131.0.6778.69 · net/base/features.cc
    published: null
    accessed: 2026-12-13
    quote: 'BASE_FEATURE(kUseMLKEM, "UseMLKEM", base::FEATURE_ENABLED_BY_DEFAULT);'
scopes:
  - id: outbound-https
    label: Outbound HTTPS
    operation: tls
    plane: data
    applies_when: Brave desktop 1.73.89 or later with default settings and a compatible TLS 1.3 peer.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - brave-131-engine
      - chrome-mlkem-offer
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - brave-131-engine
          - brave-upstream-tls
          - chromium-131-mlkem
        note: Desktop only. Brave states it uses upstream Chromium’s TLS implementation unmodified, and Chromium 131.0.6778.69, bundled in Brave 1.73.89, turns hybrid ML-KEM on by default for desktop builds.
        since_version: 1.73.89
        algorithm: X25519MLKEM768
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

Brave desktop prefers hybrid key exchange from 1.73.89. For ML-DSA server authentication in 1.101.63, use HTTPS over TCP with a privately trusted chain. iOS uses Apple’s TLS stack.
