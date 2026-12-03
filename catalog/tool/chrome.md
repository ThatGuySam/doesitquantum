---
schema_version: 1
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
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The Chrome Root Store’s published MTC plan does not establish a default PQ certificate chain."
  sources:
    - url: "https://blog.google/security/cultivating-a-robust-and-efficient-quantum-safe-https/"
      title: "Cultivating a robust and efficient quantum-safe HTTPS"
      published: null
      accessed: "2026-12-03"
      quote: "every MTC-based connection is backed by a traditional, trusted X.509 certificate during this experiment."
summary: "Check the TLS group separately from the browser’s certificate trust policy."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "blog.google"
  - "security.googleblog.com"
statements:
  - url: "https://blog.google/security/cultivating-a-robust-and-efficient-quantum-safe-https/"
    title: "Cultivating a robust and efficient quantum-safe HTTPS"
    publisher: "Google"
    published: "2026-02-27"
    accessed: "2026-12-03"
    kind: "roadmap"
    quote: "This will establish a modern, purpose-built trust store specifically designed for the requirements of a post-quantum web."
  - url: "https://blog.google/chromium/advancing-our-amazing-bet-on-asymmetric/"
    title: "Advancing Our Amazing Bet on Asymmetric Cryptography"
    publisher: "Google"
    published: "2024-05-23"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "We’re happy to announce that we have enabled the latest Kyber draft specification by default for TLS 1.3 and QUIC on all desktop Chrome platforms as of Chrome 124."
---

Check the TLS group separately from the browser’s certificate trust policy.

## Official statements

- [Cultivating a robust and efficient quantum-safe HTTPS](<https://blog.google/security/cultivating-a-robust-and-efficient-quantum-safe-https/>) · 2026-02-27
- [Advancing Our Amazing Bet on Asymmetric Cryptography](<https://blog.google/chromium/advancing-our-amazing-bet-on-asymmetric/>) · 2024-05-23
