---
schema_version: 3
description: The xxhash Python binding computes fast, non-cryptographic hashes with xxHash.
description_source: https://raw.githubusercontent.com/ifduyue/python-xxhash/v4.1.0/README.rst
latest_known_version: 4.1.0
latest_known_version_source: https://pypi.org/pypi/xxhash/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: symmetric-or-hash-only
  reason: The binding computes a non-cryptographic hash of input data.
aliases: []
registry: pypi/xxhash
id: xxhash
name: xxhash
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: A hash digest does not negotiate a shared key.
  sources:
    - url: https://raw.githubusercontent.com/ifduyue/python-xxhash/v4.1.0/README.rst
      title: xxhash 4.1.0 README.rst
      published: null
      accessed: 2026-12-29
      quote: |-
        xxhash is **NOT** a cryptographic hash function, it is a
        non-cryptographic hash algorithm aimed at speed and quality.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: An xxHash digest cannot authenticate a signer.
  sources:
    - url: https://raw.githubusercontent.com/ifduyue/python-xxhash/v4.1.0/README.rst
      title: xxhash 4.1.0 README.rst
      published: null
      accessed: 2026-12-29
      quote: |-
        xxhash is **NOT** a cryptographic hash function, it is a
        non-cryptographic hash algorithm aimed at speed and quality.
summary: The publisher describes xxHash as a non-cryptographic hash. It provides neither key exchange nor digital signatures.
last_verified: 2026-12-29
confidence: primary
dependencies: []
upstream_url: https://github.com/ifduyue/python-xxhash
---

The publisher describes xxHash as a non-cryptographic hash. It provides neither key exchange nor digital signatures.
