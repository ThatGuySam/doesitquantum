---
schema_version: 3
description: Google Resumable Media provides Python utilities for downloading media and resuming uploads.
description_source: https://pypi.org/pypi/google-resumable-media/2.11.1/json
latest_known_version: 2.11.1
latest_known_version_source: https://pypi.org/pypi/google-resumable-media/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The download helper sends requests through a session supplied by its caller.
aliases: []
registry: pypi/google-resumable-media
id: google-resumable-media
name: Google Resumable Media
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The supplied session and media endpoint determine the key exchange for HTTPS transfers.
  sources:
    - url: https://raw.githubusercontent.com/googleapis/google-cloud-python/google-resumable-media-v2.11.1/packages/google-resumable-media/google/resumable_media/requests/download.py
      title: Google Resumable Media 2.11.1 google/resumable_media/requests/download.py
      published: null
      accessed: 2026-12-29
      quote: |-
        transport (~requests.Session): A ``requests`` object which can
                        make authenticated requests.
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The media endpoint’s certificate chain and the session settings determine server authentication.
  sources:
    - url: https://raw.githubusercontent.com/googleapis/google-cloud-python/google-resumable-media-v2.11.1/packages/google-resumable-media/google/resumable_media/requests/download.py
      title: Google Resumable Media 2.11.1 google/resumable_media/requests/download.py
      published: null
      accessed: 2026-12-29
      quote: |-
        transport (~requests.Session): A ``requests`` object which can
                        make authenticated requests.
summary: The download API accepts a Requests session. Key exchange and certificate signatures for HTTPS remain unknown.
last_verified: 2026-12-29
confidence: unverified
upstream_url: https://github.com/googleapis/google-cloud-python
dependencies:
  - target: pypi/aiohttp
    constraint: <4.0.0,>=3.6.2; extra == "aiohttp"
    usage: possible
    source: https://pypi.org/pypi/google-resumable-media/2.11.1/json
    basis: declared
  - target: pypi/google-auth
    constraint: <3.0.0,>=2.14.1; extra == "aiohttp"
    usage: possible
    source: https://pypi.org/pypi/google-resumable-media/2.11.1/json
    basis: declared
  - target: pypi/google-crc32c
    constraint: <2.0.0,>=1.0.0
    usage: runtime
    source: https://pypi.org/pypi/google-resumable-media/2.11.1/json
    basis: declared
  - target: pypi/requests
    constraint: <3.0.0,>=2.18.0; extra == "requests"
    usage: possible
    source: https://pypi.org/pypi/google-resumable-media/2.11.1/json
    basis: declared
---

The download API accepts a Requests session. Key exchange and certificate signatures for HTTPS remain unknown.

This assessment covers the synchronous Requests download helper. Other transports need separate review.
