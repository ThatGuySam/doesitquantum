---
schema_version: 3
description: tiktoken is a fast BPE tokeniser for use with OpenAI's models.
description_source: https://pypi.org/pypi/tiktoken/json
latest_known_version: 0.14.0
latest_known_version_source: https://pypi.org/pypi/tiktoken/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares requests, a networking dependency that can perform requests when used.
aliases: []
registry: pypi/tiktoken
id: tiktoken
name: tiktoken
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
upstream_url: https://github.com/openai/tiktoken
dependencies:
  - target: pypi/blobfile
    constraint: '>=3; extra == "blobfile"'
    usage: possible
    source: https://pypi.org/pypi/tiktoken/0.14.0/json
    basis: declared
  - target: pypi/regex
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/tiktoken/0.14.0/json
    basis: declared
  - target: pypi/requests
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/tiktoken/0.14.0/json
    basis: declared
---

The manifest declares requests, a networking dependency that can perform requests when used.
