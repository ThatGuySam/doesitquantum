---
schema_version: 1
id: "boto3"
name: "boto3"
kind: "package"
ecosystem: "pypi"
vendor: "boto"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Boto3 constructs its default session with botocore. The transport, request signer and service configuration determine the algorithms."
  sources:
    - url: "https://raw.githubusercontent.com/boto/boto3/develop/boto3/session.py"
      title: "Boto3 session source"
      published: null
      accessed: "2026-12-03"
      quote: "self._session = botocore.session.get_session()"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Boto3 constructs its default session with botocore. The transport, request signer and service configuration determine the algorithms."
  sources:
    - url: "https://raw.githubusercontent.com/boto/boto3/develop/boto3/session.py"
      title: "Boto3 session source"
      published: null
      accessed: "2026-12-03"
      quote: "self._session = botocore.session.get_session()"
summary: "Check botocore and urllib3 for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
---

Check botocore and urllib3 for the effective algorithms.
