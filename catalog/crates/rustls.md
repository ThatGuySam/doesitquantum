---
schema_version: 1
id: "rustls"
name: "rustls"
kind: "package"
ecosystem: "crates"
vendor: "rustls"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "0.23.27"
  algorithm: "X25519MLKEM768"
  note: "AWS-LC offered the hybrid in 0.23.22 and prioritized it with default features from 0.23.27. From 0.23.48, AWS-LC prefers it even without prefer-post-quantum."
  sources:
    - url: "https://github.com/rustls/rustls/releases/tag/v%2F0.23.27"
      title: "rustls/rustls v/0.23.27 release notes"
      published: "2025-05-05"
      accessed: "2026-12-03"
      quote: "Prefer post-quantum key exchange algorithms by default."
    - url: "https://github.com/rustls/rustls/releases/tag/v%2F0.23.22"
      title: "rustls/rustls v/0.23.22 release notes"
      published: "2025-01-30"
      accessed: "2026-12-03"
      quote: "This is supported by default, but offered at a low algorithm negotiation priority"
    - url: "https://github.com/rustls/rustls/releases/tag/v/0.23.48"
      title: "Rustls 0.23.48 release notes"
      published: null
      accessed: "2026-12-03"
      quote: "The aws-lc-rs provider now prefers X25519MLKEM768 key exchange regardless of crate features."
signatures:
  status: "pq-opt-in"
  since_version: "0.23.44"
  algorithm: "ML-DSA"
  note: "The default aws-lc-rs provider supports ML-DSA. Authentication requires configuring certificates and trust in a private hierarchy."
  sources:
    - url: "https://github.com/rustls/rustls/releases/tag/v%2F0.23.44"
      title: "rustls/rustls v/0.23.44 release notes"
      published: "2026-09-07"
      accessed: "2026-12-03"
      quote: "Support for post-quantum secure ML-DSA certificates is now enabled by default"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "github.com/rustls"
statements:
  - url: "https://github.com/rustls/rustls/releases/tag/v/0.23.48"
    title: "Rustls 0.23.48 release notes"
    published: "2026-12-03"
    accessed: "2026-12-03"
    quote: "The aws-lc-rs provider now prefers X25519MLKEM768 key exchange regardless of crate features."
    publisher: "Rustls"
    kind: "release-notes"
  - url: "https://github.com/rustls/rustls/releases/tag/v%2F0.23.44"
    title: "Release 0.23.44 · rustls/rustls"
    publisher: "rustls"
    published: "2026-09-07"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "Support for post-quantum secure ML-DSA certificates is now enabled by default in the aws-lc-rs crypto provider."
  - url: "https://github.com/rustls/rustls/releases/tag/v%2F0.23.27"
    title: "Release 0.23.27 · rustls/rustls"
    publisher: "rustls"
    published: "2025-05-05"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "Prefer post-quantum key exchange algorithms by default."
  - url: "https://github.com/rustls/rustls/releases/tag/v%2F0.23.22"
    title: "Release 0.23.22 · rustls/rustls"
    publisher: "rustls"
    published: "2025-01-30"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "Support for post-quantum-secure key exchange using X25519MLKEM768 when using the aws-lc-rs provider."
---

Check the recorded algorithm, minimum version and provider for the feature you use.

## Official statements

- [Rustls 0.23.48 release notes](<https://github.com/rustls/rustls/releases/tag/v/0.23.48>) · 2026-12-03
- [Release 0.23.44 · rustls/rustls](<https://github.com/rustls/rustls/releases/tag/v%2F0.23.44>) · 2026-09-07
- [Release 0.23.27 · rustls/rustls](<https://github.com/rustls/rustls/releases/tag/v%2F0.23.27>) · 2025-05-05
- [Release 0.23.22 · rustls/rustls](<https://github.com/rustls/rustls/releases/tag/v%2F0.23.22>) · 2025-01-30
