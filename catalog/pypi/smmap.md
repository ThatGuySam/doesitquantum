---
schema_version: 3
description: smmap manages memory-mapped regions of files in Python.
description_source: https://pypi.org/pypi/smmap/5.0.3/json
latest_known_version: 5.0.3
latest_known_version_source: https://pypi.org/pypi/smmap/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The manager tracks mapped files and their local readers.
aliases: []
registry: pypi/smmap
id: smmap
name: smmap
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Memory mapping does not establish a session with a peer.
  sources:
    - url: https://pypi.org/pypi/smmap/5.0.3/json
      title: smmap 5.0.3 release description
      published: 2026-03-09
      accessed: 2026-12-28
      quote: Smmap wraps an interface around mmap and tracks the mapped files as well as the amount of clients who use it.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Mapping a file does not verify its signature or sign its contents.
  sources:
    - url: https://pypi.org/pypi/smmap/5.0.3/json
      title: smmap 5.0.3 release description
      published: 2026-03-09
      accessed: 2026-12-28
      quote: Smmap wraps an interface around mmap and tracks the mapped files as well as the amount of clients who use it.
summary: smmap tracks access to memory-mapped files. The reviewed operation has no public-key step.
last_verified: 2026-12-29
confidence: primary
dependencies: []
upstream_url: https://github.com/gitpython-developers/smmap
---

smmap tracks access to memory-mapped files. The reviewed operation has no public-key step.
