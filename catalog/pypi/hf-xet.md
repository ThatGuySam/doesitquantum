---
schema_version: 3
description: Fast transfer of large files with the Hugging Face Hub.
description_source: https://pypi.org/pypi/hf-xet/json
latest_known_version: 1.8.2
latest_known_version_source: https://pypi.org/pypi/hf-xet/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The package uploads and downloads data from Hugging Face Xet storage over HTTPS.
aliases: []
registry: pypi/hf-xet
id: hf-xet
name: hf-xet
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
summary: The package uploads and downloads data from Hugging Face Xet storage over HTTPS.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/huggingface/xet-core.git
dependencies:
  - target: pypi/pytest
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/hf-xet/1.8.2/json
    basis: declared
---

The package uploads and downloads data from Hugging Face Xet storage over HTTPS.
