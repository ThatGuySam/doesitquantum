---
schema_version: 3
description: Chrome is Google's web browser.
description_source: https://www.google.com/chrome/
latest_known_version: "159.0.8154.59"
latest_known_version_source: https://googlechromelabs.github.io/chrome-for-testing/last-known-good-versions.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "chrome"
name: "Google Chrome"
kind: "app"
ecosystem: "tool"
vendor: "Google"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "124 (desktop)"
  algorithm: "X25519Kyber768Draft00, then X25519MLKEM768"
  note: "inherits from: boringssl with Chrome policy; 115 offered a flag, 116 began a rollout, 124 enabled desktop Kyber and 131 switched to ML-KEM."
  sources:
    - url: "https://blog.chromium.org/2023/08/protecting-chrome-traffic-with-hybrid.html"
      title: "Chromium Blog: Protecting Chrome Traffic with Hybrid Kyber KEM"
      published: null
      accessed: "2026-12-03"
      quote: "available behind a flag in Chrome 115"
    - url: "https://blog.google/chromium/advancing-our-amazing-bet-on-asymmetric/"
      title: "Advancing Our Amazing Bet on Asymmetric Cryptography"
      published: null
      accessed: "2026-12-03"
      quote: "by default for TLS 1.3 and QUIC on all desktop Chrome platforms as of Chrome 124"
    - url: "https://security.googleblog.com/2024/09/a-new-path-for-kyber-on-web.html"
      title: "Google Online Security Blog: A new path for Kyber on the web"
      published: "2024-09-13"
      accessed: "2026-12-03"
      quote: "Chrome will switch from supporting Kyber to ML-KEM"
signatures:
  status: pq-opt-in
  since_version: "150"
  algorithm: ML-DSA
  note: Chrome 150 and later accept ML-DSA certificates and TLS signatures in private PKI hierarchies whose trust anchors an administrator or user installs (chrome://certificate-manager or the CACertificates enterprise policies); non-iOS platforms only. The public Chrome Root Store has no ML-DSA roots; its planned Quantum-resistant Root Store uses Merkle Tree Certificates and remains a Canary test behind flags.
  sources:
    - url: https://googlechrome.github.io/chromerootprogram/cqrp/testing/
      title: Chrome Quantum-resistant Root Program - Testing Instructions
      published: 2026-12-07
      accessed: 2026-12-09
      quote: Beginning in Chrome 150, Chrome supports ML-DSA in private PKI hierarchies, making it possible to test non-MTC post-quantum X.509 certificates locally or within enterprise environments.
    - url: https://chromestatus.com/feature/5174590524489728
      title: Support for ML-DSA in TLS - Chrome Platform Status
      published: null
      accessed: 2026-12-09
      quote: Chrome 150 adds support for Module-Lattice-Based Digital Signature Algorithm (ML-DSA) signing algorithms and certificates in TLS.
    - url: https://blog.google/security/cultivating-a-robust-and-efficient-quantum-safe-https/
      title: Cultivating a robust and efficient quantum-safe HTTPS
      published: null
      accessed: 2026-12-09
      quote: every MTC-based connection is backed by a traditional, trusted X.509 certificate during this experiment.
  requires:
    - private-pki
summary: "Chrome offers hybrid X25519MLKEM768 key exchange by default: desktop since 124 with draft Kyber, and ML-KEM since 131. ML-DSA certificates work from Chrome 150 only with a privately installed trust anchor, and public sites still use classical certificates."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "blog.google"
  - "security.googleblog.com"
  - "www.chromium.org"
  - "blog.chromium.org"
  - "new.chromium.org"
statements:
  - url: "https://blog.google/security/cultivating-a-robust-and-efficient-quantum-safe-https/"
    title: "Cultivating a robust and efficient quantum-safe HTTPS"
    publisher: "Google"
    published: "2026-02-27"
    accessed: "2026-12-03"
    kind: "roadmap"
    quote: "This will establish a modern, purpose-built trust store specifically designed for the requirements of a post-quantum web."
  - url: "https://www.chromium.org/Home/chromium-security/post-quantum-auth-roadmap/"
    title: "Post-Quantum HTTPS Authentication Roadmap"
    published: "2026-02-27"
    accessed: "2026-12-03"
    quote: "Chromium is already working to add support for PQ authentication in TLS."
    publisher: "Chromium"
    kind: "roadmap"
  - url: "https://security.googleblog.com/2024/09/a-new-path-for-kyber-on-web.html"
    title: "A new path for Kyber on the web"
    published: "2024-09-13"
    accessed: "2026-12-03"
    quote: "Chrome will switch from supporting Kyber to ML-KEM"
    publisher: "Google"
    kind: "announcement"
  - url: "https://blog.google/chromium/advancing-our-amazing-bet-on-asymmetric/"
    title: "Advancing Our Amazing Bet on Asymmetric Cryptography"
    publisher: "Google"
    published: "2024-05-23"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "We’re happy to announce that we have enabled the latest Kyber draft specification by default for TLS 1.3 and QUIC on all desktop Chrome platforms as of Chrome 124."
  - url: "https://blog.chromium.org/2023/08/protecting-chrome-traffic-with-hybrid.html"
    title: "Protecting Chrome traffic with hybrid Kyber"
    published: "2023-08-10"
    accessed: "2026-12-03"
    quote: "Chrome will begin supporting X25519Kyber768 for establishing symmetric secrets in TLS, starting in Chrome 116, and available behind a flag in Chrome 115."
    publisher: "Chromium"
    kind: "announcement"
  - url: "https://new.chromium.org/Home/chromium-security/quarterly-updates/"
    title: "Chrome Security quarterly updates"
    published: null
    accessed: "2026-12-03"
    quote: "ML-KEM is now enabled by default in Chrome on Windows, Mac, Linux, ChromeOS, and Android, as of Chrome 131."
    publisher: "Chromium"
    kind: "status"
headline_scope: outbound-https
scope_sources:
  - id: chrome-124-default
    url: https://blog.google/chromium/advancing-our-amazing-bet-on-asymmetric/
    title: Advancing Our Amazing Bet on Asymmetric Cryptography
    quote: by default for TLS 1.3 and QUIC on all desktop Chrome platforms as of Chrome 124
    published: null
    accessed: 2026-12-03
  - id: chrome-131-mlkem
    url: https://security.googleblog.com/2024/09/a-new-path-for-kyber-on-web.html
    title: 'Google Online Security Blog: A new path for Kyber on the web'
    quote: Chrome will switch from supporting Kyber to ML-KEM
    published: 2024-09-13
    accessed: 2026-12-03
  - id: browser-tls-provider
    url: https://www.chromium.org/Home/chromium-security/quarterly-updates/
    title: Chromium TLS implementation
    published: null
    accessed: '2026-12-03'
    quote: technologies underlying HTTPS via the Chrome Root Program and our BoringSSL library
scopes:
  - id: outbound-https
    label: Outbound HTTPS
    operation: tls
    plane: data
    applies_when: Desktop Chrome 131 or later with default TLS policy and a compatible TLS 1.3 peer.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - chrome-124-default
      - chrome-131-mlkem
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - chrome-124-default
          - chrome-131-mlkem
        note: Chrome 124 enabled draft Kyber by default on desktop. Chrome 131 switched the default offer to standardized hybrid ML-KEM.
        since_version: '131'
        algorithm: X25519Kyber768Draft00, then X25519MLKEM768
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: requirement-1
        target: tool/boringssl
        version_constraint: Browser build using its documented bundled TLS implementation
        applies_when: Desktop Chrome 131 or later with default TLS policy and a compatible TLS 1.3 peer.
        feature: Browser TLS implementation
        source_refs:
          - browser-tls-provider
        selection: selected
        evaluation:
          status: unresolved
          note: Chrome’s BoringSSL integration supplies TLS. Chrome’s own policy and pinned library revision control its key offer.
dependencies:
  - target: tool/boringssl
    constraint: TLS implementation. Chrome applies its own release-specific group policy.
    usage: possible
    basis: declared
    relationship: context
    scope: TLS implementation. Chrome applies its own release-specific group policy.
    source: https://chromium.googlesource.com/chromium/src/+/refs/tags/131.0.6778.69/net/socket/ssl_client_socket_impl.cc?format=TEXT
---

Chrome offers hybrid X25519MLKEM768 key exchange by default: desktop since 124 with draft Kyber, and ML-KEM since 131. ML-DSA certificates work from Chrome 150 only with a privately installed trust anchor, and public sites still use classical certificates.

## Official statements

- [Cultivating a robust and efficient quantum-safe HTTPS](<https://blog.google/security/cultivating-a-robust-and-efficient-quantum-safe-https/>) · 2026-02-27
- [Post-Quantum HTTPS Authentication Roadmap](<https://www.chromium.org/Home/chromium-security/post-quantum-auth-roadmap/>) · 2026-02-27
- [A new path for Kyber on the web](<https://security.googleblog.com/2024/09/a-new-path-for-kyber-on-web.html>) · 2024-09-13
- [Advancing Our Amazing Bet on Asymmetric Cryptography](<https://blog.google/chromium/advancing-our-amazing-bet-on-asymmetric/>) · 2024-05-23
- [Protecting Chrome traffic with hybrid Kyber](<https://blog.chromium.org/2023/08/protecting-chrome-traffic-with-hybrid.html>) · 2023-08-10
- [Chrome Security quarterly updates](<https://new.chromium.org/Home/chromium-security/quarterly-updates/>) · read 2026-12-03
