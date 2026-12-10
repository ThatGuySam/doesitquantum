---
schema_version: 3
description: Utility library for gitignore style pattern matching of file paths.
description_source: https://pypi.org/pypi/pathspec/json
latest_known_version: 1.1.1
latest_known_version_source: https://pypi.org/pypi/pathspec/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package matches paths against caller-supplied patterns.
aliases: []
registry: pypi/pathspec
dependencies:
  - target: pypi/google-re2
    constraint: '>=1.1; extra == "re2"'
    usage: possible
    source: https://pypi.org/pypi/pathspec/1.1.1/json
    basis: declared
  - target: pypi/hyperscan
    constraint: '>=0.7; extra == "hyperscan"'
    usage: possible
    source: https://pypi.org/pypi/pathspec/1.1.1/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: '>=4; extra == "optional"'
    usage: possible
    source: https://pypi.org/pypi/pathspec/1.1.1/json
    basis: declared
id: "pathspec"
name: "pathspec"
kind: "package"
ecosystem: "pypi"
vendor: "cpburnz"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/pathspec/json
      title: PyPI publisher metadata for pathspec
      published: null
      accessed: 2026-12-03
      quote: Utility library for gitignore style pattern matching of file paths.
    - url: https://pypi.org/pypi/pathspec/1.1.1/json
      title: Python package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Utility library for gitignore style pattern matching of file paths.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/pathspec/json
      title: PyPI publisher metadata for pathspec
      published: null
      accessed: 2026-12-03
      quote: Utility library for gitignore style pattern matching of file paths.
    - url: https://pypi.org/pypi/pathspec/1.1.1/json
      title: Python package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Utility library for gitignore style pattern matching of file paths.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
