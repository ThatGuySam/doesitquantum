---
schema_version: 3
description: The FlatBuffers Python runtime reads and writes structured binary data.
description_source: https://pypi.org/pypi/flatbuffers/26.12.11/json
latest_known_version: 26.12.11
latest_known_version_source: https://pypi.org/pypi/flatbuffers/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The Python runtime builds and reads serialized buffers.
aliases: []
registry: pypi/flatbuffers
id: flatbuffers
name: FlatBuffers for Python
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Serializing a buffer does not exchange keys with a peer.
  sources:
    - url: https://pypi.org/pypi/flatbuffers/26.12.11/json
      title: flatbuffers 26.12.11 release description
      published: 2026-12-12
      accessed: 2026-12-28
      quote: The FlatBuffers serialization format for Python
    - url: https://raw.githubusercontent.com/google/flatbuffers/v26.12.11/python/flatbuffers/builder.py
      title: flatbuffers 26.12.11 python/flatbuffers/builder.py
      published: null
      accessed: 2026-12-29
      quote: A Builder is used to construct one or more FlatBuffers.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Serialization does not sign the resulting bytes or verify a sender.
  sources:
    - url: https://pypi.org/pypi/flatbuffers/26.12.11/json
      title: flatbuffers 26.12.11 release description
      published: 2026-12-12
      accessed: 2026-12-28
      quote: The FlatBuffers serialization format for Python
    - url: https://raw.githubusercontent.com/google/flatbuffers/v26.12.11/python/flatbuffers/builder.py
      title: flatbuffers 26.12.11 python/flatbuffers/builder.py
      published: null
      accessed: 2026-12-29
      quote: A Builder is used to construct one or more FlatBuffers.
summary: FlatBuffers defines the data format. Applications choose how to transport and authenticate the buffers.
last_verified: 2026-12-29
confidence: primary
dependencies: []
upstream_url: https://github.com/google/flatbuffers
---

FlatBuffers defines the data format. Applications choose how to transport and authenticate the buffers.
