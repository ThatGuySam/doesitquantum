---
schema_version: 3
description: The Google API Python Client calls Google APIs described by discovery documents.
description_source: https://pypi.org/pypi/google-api-python-client/2.204.1/json
latest_known_version: 2.204.1
latest_known_version_source: https://pypi.org/pypi/google-api-python-client/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The client sends API requests using the httplib2 HTTP library.
aliases: []
registry: pypi/google-api-python-client
id: google-api-python-client
name: Google API Python Client
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The installed HTTP transport and the selected Google API endpoint determine the negotiated group.
  sources:
    - url: https://raw.githubusercontent.com/googleapis/google-api-python-client/v2.204.1/docs/thread_safety.md
      title: Google API Python Client 2.204.1 docs/thread_safety.md
      published: null
      accessed: 2026-12-29
      quote: The google-api-python-client library is built on top of the [httplib2](https://github.com/httplib2/httplib2) library
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The API endpoint’s certificate chain determines the server signatures for HTTPS.
  sources:
    - url: https://raw.githubusercontent.com/googleapis/google-api-python-client/v2.204.1/docs/thread_safety.md
      title: Google API Python Client 2.204.1 docs/thread_safety.md
      published: null
      accessed: 2026-12-29
      quote: The google-api-python-client library is built on top of the [httplib2](https://github.com/httplib2/httplib2) library
summary: The client uses httplib2 for HTTP requests. Key exchange and certificate signatures for HTTPS remain unknown.
last_verified: 2026-12-29
confidence: unverified
upstream_url: https://github.com/googleapis/google-api-python-client
dependencies:
  - target: pypi/google-api-core
    constraint: "!=2.0.*,!=2.1.*,!=2.2.*,!=2.3.0,<3.0.0,>=1.31.5"
    usage: runtime
    source: https://pypi.org/pypi/google-api-python-client/2.204.1/json
    basis: declared
  - target: pypi/google-auth
    constraint: "!=2.24.0,!=2.25.0,<3.0.0,>=1.32.0"
    usage: runtime
    source: https://pypi.org/pypi/google-api-python-client/2.204.1/json
    basis: declared
  - target: pypi/google-auth-httplib2
    constraint: <1.0.0,>=0.2.0
    usage: runtime
    source: https://pypi.org/pypi/google-api-python-client/2.204.1/json
    basis: declared
  - target: pypi/httplib2
    constraint: <1.0.0,>=0.19.0
    usage: runtime
    source: https://pypi.org/pypi/google-api-python-client/2.204.1/json
    basis: declared
  - target: pypi/uritemplate
    constraint: <5,>=3.0.1
    usage: runtime
    source: https://pypi.org/pypi/google-api-python-client/2.204.1/json
    basis: declared
---

The client uses httplib2 for HTTP requests. Key exchange and certificate signatures for HTTPS remain unknown.

The transport guide describes supplying a separate HTTP object for each thread. This entry covers API connections.
