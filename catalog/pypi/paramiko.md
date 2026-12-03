---
schema_version: 1
id: "paramiko"
name: "paramiko"
kind: "package"
ecosystem: "pypi"
vendor: "paramiko"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "5.1.0"
  algorithm: "mlkem768x25519-sha256"
  note: "Paramiko prefers the hybrid when cryptography exposes ML-KEM and the peer supports it."
  sources:
    - url: "https://raw.githubusercontent.com/paramiko/paramiko/5.1.0/sites/www/changelog.rst"
      title: "raw.githubusercontent.com · changelog.rst"
      published: null
      accessed: "2026-12-03"
      quote: "it is preferred over the existing classical methods when available."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The released preferred host and user keys are classical."
  sources:
    - url: "https://raw.githubusercontent.com/paramiko/paramiko/5.1.0/paramiko/transport.py"
      title: "raw.githubusercontent.com · transport.py"
      published: null
      accessed: "2026-12-03"
      quote: "_preferred_pubkeys = ("
    - url: "https://github.com/paramiko/paramiko/issues/2594"
      title: "Open upstream tracker"
      published: "2026-04-18"
      accessed: "2026-12-03"
      quote: "Post-quantum cryptography audit — RSA/ECC/SHA-1 usages flagged by NIST migration guidance"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
