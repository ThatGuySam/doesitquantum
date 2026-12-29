---
schema_version: 3
description: jsonpatch applies RFC 6902 patches to JSON documents in Python.
description_source: https://raw.githubusercontent.com/stefankoegl/python-json-patch/v1.49/README.md
latest_known_version: "1.49"
latest_known_version_source: https://pypi.org/pypi/jsonpatch/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Patch operations transform JSON data supplied by the caller.
aliases: []
registry: pypi/jsonpatch
id: jsonpatch
name: jsonpatch
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Applying a patch does not negotiate transport keys.
  sources:
    - url: https://raw.githubusercontent.com/stefankoegl/python-json-patch/v1.49/README.md
      title: jsonpatch 1.49 README.md
      published: null
      accessed: 2026-12-29
      quote: |-
        Library to apply JSON Patches according to
        [RFC 6902](https://datatracker.ietf.org/doc/html/rfc6902)
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The patch format does not verify a digital signature on the document.
  sources:
    - url: https://raw.githubusercontent.com/stefankoegl/python-json-patch/v1.49/README.md
      title: jsonpatch 1.49 README.md
      published: null
      accessed: 2026-12-29
      quote: |-
        Library to apply JSON Patches according to
        [RFC 6902](https://datatracker.ietf.org/doc/html/rfc6902)
summary: The library applies JSON patches. The calling application handles delivery and authentication.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: pypi/jsonpointer
    constraint: ">=3.8"
    usage: runtime
    source: https://pypi.org/pypi/jsonpatch/1.49/json
    basis: declared
upstream_url: https://github.com/stefankoegl/python-json-patch
---

The library applies JSON patches. The calling application handles delivery and authentication.
