---
schema_version: 1
id: "ssh2"
name: "ssh2"
kind: "package"
ecosystem: "npm"
vendor: "mscdex"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The v1.17.0 key exchange list is classical and ML-KEM is tracked in PR 1471."
  sources:
    - url: "https://raw.githubusercontent.com/mscdex/ssh2/v1.17.0/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "Key exchange algorithms."
    - url: "https://github.com/mscdex/ssh2/pull/1471"
      title: "Open upstream tracker"
      published: "2025-10-29"
      accessed: "2026-12-03"
      quote: "add mlkem768x25519-sha256 key exchange support"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "Version 1.17.0 lists classical SSH host key types."
  sources:
    - url: "https://raw.githubusercontent.com/mscdex/ssh2/v1.17.0/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "Server host key formats."
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
---

Review the package’s key exchange and signature paths where it is used.
