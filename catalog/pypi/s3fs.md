---
schema_version: 3
description: Convenient Filesystem interface over S3.
description_source: https://pypi.org/pypi/s3fs/json
latest_known_version: 2026.9.0
latest_known_version_source: https://pypi.org/pypi/s3fs/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares aiohttp, a networking dependency that can perform requests when used.
aliases: []
registry: pypi/s3fs
id: s3fs
name: s3fs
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
summary: The manifest declares aiohttp, a networking dependency that can perform requests when used.
last_verified: 2026-12-09
confidence: unverified
dependencies:
  - target: pypi/aiobotocore
    constraint: <4.0.0,>=2.19.0
    usage: runtime
    source: https://pypi.org/pypi/s3fs/2026.9.0/json
    basis: declared
  - target: pypi/aiohttp
    constraint: "!=4.0.0a0,!=4.0.0a1,>=3.9.0"
    usage: runtime
    source: https://pypi.org/pypi/s3fs/2026.9.0/json
    basis: declared
  - target: pypi/fsspec
    constraint: <2026.9.1,>=2026.9.0
    usage: runtime
    source: https://pypi.org/pypi/s3fs/2026.9.0/json
    basis: declared
---

The manifest declares aiohttp, a networking dependency that can perform requests when used.
