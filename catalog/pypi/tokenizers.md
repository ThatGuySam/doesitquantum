---
schema_version: 3
description: null
description_source: null
latest_known_version: 0.23.3
latest_known_version_source: https://pypi.org/pypi/tokenizers/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares requests, a networking dependency that can perform requests when used.
aliases: []
registry: pypi/tokenizers
id: tokenizers
name: tokenizers
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The manifest declares requests, a networking dependency that can perform requests when used.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/huggingface/tokenizers
dependencies:
  - target: pypi/datasets
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/tokenizers/0.23.3/json
    basis: declared
  - target: pypi/huggingface-hub
    constraint: <3.0,>=0.16.4
    usage: runtime
    source: https://pypi.org/pypi/tokenizers/0.23.3/json
    basis: declared
  - target: pypi/numpy
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/tokenizers/0.23.3/json
    basis: declared
  - target: pypi/pytest
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/tokenizers/0.23.3/json
    basis: declared
  - target: pypi/pytest-asyncio
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/tokenizers/0.23.3/json
    basis: declared
  - target: pypi/requests
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/tokenizers/0.23.3/json
    basis: declared
  - target: pypi/ruff
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/tokenizers/0.23.3/json
    basis: declared
  - target: pypi/setuptools-rust
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/tokenizers/0.23.3/json
    basis: declared
  - target: pypi/sphinx
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/tokenizers/0.23.3/json
    basis: declared
  - target: pypi/sphinx-rtd-theme
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/tokenizers/0.23.3/json
    basis: declared
  - target: pypi/tokenizers
    constraint: '[testing]; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/tokenizers/0.23.3/json
    basis: declared
  - target: pypi/ty
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/tokenizers/0.23.3/json
    basis: declared
---

The manifest declares requests, a networking dependency that can perform requests when used.
