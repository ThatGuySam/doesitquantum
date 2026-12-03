---
schema_version: 1
id: "asyncssh"
name: "asyncssh"
kind: "package"
ecosystem: "pypi"
vendor: "ronf"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "2.18.0"
  algorithm: "mlkem768x25519-sha256 and NIST-curve hybrids"
  note: "First available with liboqs installed. From 2.24.0, a compatible PyCA cryptography build also enables ML-KEM without liboqs."
  sources:
    - url: "https://raw.githubusercontent.com/ronf/asyncssh/master/docs/changes.rst"
      title: "raw.githubusercontent.com · changes.rst"
      published: null
      accessed: "2026-12-03"
      quote: "Added support for post-quantum ML-KEM key exchange algorithms,"
    - url: "https://raw.githubusercontent.com/ronf/asyncssh/master/docs/changes.rst"
      title: "AsyncSSH 2.24.0 release notes"
      published: "2026-06-27"
      accessed: "2026-12-03"
      quote: "Added support for ML-KEM key exchange from the PyCA cryptography package when it is available."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The published SSH public-key algorithm list remains classical."
  sources:
    - url: "https://raw.githubusercontent.com/ronf/asyncssh/v2.24.2/asyncssh/eddsa.py"
      title: "raw.githubusercontent.com · eddsa.py"
      published: null
      accessed: "2026-12-03"
      quote: "ssh-ed25519"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
