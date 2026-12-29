---
schema_version: 3
description: pre-commit manages Git hooks written in different programming languages.
description_source: https://pypi.org/pypi/pre-commit/4.7.0/json
latest_known_version: 4.7.0
latest_known_version_source: https://pypi.org/pypi/pre-commit/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The development tool invokes Git when it installs a hook from a remote repository.
  phase: build
aliases: []
registry: pypi/pre-commit
id: pre-commit
name: pre-commit
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The configured repository URL and installed Git transport determine the key exchange for remote hook installation.
  sources:
    - url: https://raw.githubusercontent.com/pre-commit/pre-commit/v4.7.0/pre_commit/store.py
      title: pre-commit 4.7.0 pre_commit/store.py
      published: null
      accessed: 2026-12-29
      quote: Clone the given url and checkout the specific ref.
    - url: https://raw.githubusercontent.com/pre-commit/pre-commit/v4.7.0/pre_commit/store.py
      title: pre-commit 4.7.0 pre_commit/store.py
      published: null
      accessed: 2026-12-29
      quote: git_cmd('fetch', 'origin', '--tags')
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Peer authentication depends on the Git transport and the remote host.
  sources:
    - url: https://raw.githubusercontent.com/pre-commit/pre-commit/v4.7.0/pre_commit/store.py
      title: pre-commit 4.7.0 pre_commit/store.py
      published: null
      accessed: 2026-12-29
      quote: Clone the given url and checkout the specific ref.
    - url: https://raw.githubusercontent.com/pre-commit/pre-commit/v4.7.0/pre_commit/store.py
      title: pre-commit 4.7.0 pre_commit/store.py
      published: null
      accessed: 2026-12-29
      quote: git_cmd('fetch', 'origin', '--tags')
summary: Remote hook installation uses Git. Key exchange and authentication signatures remain unknown.
last_verified: 2026-12-29
confidence: unverified
upstream_url: https://github.com/pre-commit/pre-commit
dependencies:
  - target: pypi/cfgv
    constraint: ">=2.0.0"
    usage: runtime
    source: https://pypi.org/pypi/pre-commit/4.7.0/json
    basis: declared
  - target: pypi/identify
    constraint: ">=1.0.0"
    usage: runtime
    source: https://pypi.org/pypi/pre-commit/4.7.0/json
    basis: declared
  - target: pypi/nodeenv
    constraint: ">=0.11.1"
    usage: runtime
    source: https://pypi.org/pypi/pre-commit/4.7.0/json
    basis: declared
  - target: pypi/pyyaml
    constraint: ">=5.1"
    usage: runtime
    source: https://pypi.org/pypi/pre-commit/4.7.0/json
    basis: declared
  - target: pypi/virtualenv
    constraint: ">=20.10.0"
    usage: runtime
    source: https://pypi.org/pypi/pre-commit/4.7.0/json
    basis: declared
---

Remote hook installation uses Git. Key exchange and authentication signatures remain unknown.

The package store fetches the selected revision through Git. Local hooks and any actions performed by hook code are outside this assessment.
