---
schema_version: 3
description: identify assigns standardized file type tags from file names and contents.
description_source: https://raw.githubusercontent.com/pre-commit/identify/v2.6.20/README.md
latest_known_version: 2.6.20
latest_known_version_source: https://pypi.org/pypi/identify/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package classifies local files by their attributes and contents.
aliases: []
registry: pypi/identify
id: identify
name: identify
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: File classification does not establish a shared key.
  sources:
    - url: https://raw.githubusercontent.com/pre-commit/identify/v2.6.20/README.md
      title: identify 2.6.20 README.md
      published: null
      accessed: 2026-12-29
      quote: |-
        Given a file (or some information about a file), return a set of standardized
        tags identifying what the file is.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: A type tag describes file content without proving who signed it.
  sources:
    - url: https://raw.githubusercontent.com/pre-commit/identify/v2.6.20/README.md
      title: identify 2.6.20 README.md
      published: null
      accessed: 2026-12-29
      quote: |-
        Given a file (or some information about a file), return a set of standardized
        tags identifying what the file is.
summary: File type detection works locally and does not authenticate the file’s origin.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: pypi/ukkonen
    constraint: ; extra == "license"
    usage: possible
    source: https://pypi.org/pypi/identify/2.6.20/json
    basis: declared
upstream_url: https://github.com/pre-commit/identify
---

File type detection works locally and does not authenticate the file’s origin.
