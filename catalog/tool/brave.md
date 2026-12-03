---
schema_version: 1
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
last_verified: "2026-12-03"
confidence: "primary"
---

Check the embedded Chromium revision and the negotiated group.
