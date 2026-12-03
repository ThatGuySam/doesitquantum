---
schema_version: 1
id: "haproxy"
name: "HAProxy"
kind: "server"
ecosystem: "server"
vendor: "HAProxy Technologies"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-opt-in"
  since_version: "3.3 Community Performance / 3.2 Enterprise"
  algorithm: "X25519MLKEM768"
  note: "inherits from: aws-lc in vendor Community Performance 3.3+ or Enterprise 3.2+ packages; the documented configuration puts hybrid curves first."
  sources:
    - url: "https://www.haproxy.com/blog/how-to-enable-post-quantum-cryptography-and-tls-termination-with-haproxy"
      title: "How to enable post-quantum cryptography & TLS termination with HAProxy Email HAProxy TechologiesHAProxy Techologies on FacebookHAProxy Techologies on GitHubHAProxy Techologies on LinkedInHAProxy Techologies on YouTubeHAProxy Techologies on Slack"
      published: null
      accessed: "2026-12-03"
      quote: "HAProxy Enterprise 3.2+ and HAProxy Community 3.3+ support hybrid post-quantum cryptography natively."
    - url: "https://www.haproxy.com/blog/how-to-enable-post-quantum-cryptography-and-tls-termination-with-haproxy"
      title: "How to enable post-quantum cryptography & TLS termination with HAProxy Email HAProxy TechologiesHAProxy Techologies on FacebookHAProxy Techologies on GitHubHAProxy Techologies on LinkedInHAProxy Techologies on YouTubeHAProxy Techologies on Slack"
      published: null
      accessed: "2026-12-03"
      quote: "ssl-default-bind-curves X25519MLKEM768:SecP256r1MLKEM768:X25519:P-384:P-256"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The release’s TLS signature selection and matching credentials were not established."
  sources: []
summary: "Verify the package flavor and both frontend and backend TLS settings."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "www.haproxy.com"
statements:
  - url: "https://www.haproxy.com/blog/how-to-enable-post-quantum-cryptography-and-tls-termination-with-haproxy"
    title: "How to enable post-quantum cryptography and TLS termination with HAProxy"
    published: null
    accessed: "2026-12-03"
    quote: "HAProxy Enterprise 3.2+ and HAProxy Community 3.3+ support hybrid post-quantum cryptography natively."
    publisher: "HAProxy Technologies"
    kind: "documentation"
---

Verify the package flavor and both frontend and backend TLS settings.

## Official statements

- [How to enable post-quantum cryptography and TLS termination with HAProxy](<https://www.haproxy.com/blog/how-to-enable-post-quantum-cryptography-and-tls-termination-with-haproxy>) · read 2026-12-03
