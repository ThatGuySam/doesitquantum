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
  reason: When s3fs creates its own session, it uses aiobotocore.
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
  note: "When s3fs creates its own session, it uses aiobotocore."
  sources:
    - url: https://raw.githubusercontent.com/fsspec/s3fs/2026.9.0/s3fs/core.py
      title: s3fs 2026.9.0 session creation
      published: null
      accessed: 2026-12-27
      quote: "self.session = aiobotocore.session.AioSession(**self.kwargs)"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: When s3fs creates its own session, it uses aiobotocore.
last_verified: 2026-12-27
confidence: primary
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

When s3fs creates its own session, it uses aiobotocore.
