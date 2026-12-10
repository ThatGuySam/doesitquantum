---
schema_version: 3
description: Python library for Apache Arrow.
description_source: https://pypi.org/pypi/pyarrow/json
latest_known_version: 26.0.1
latest_known_version_source: https://pypi.org/pypi/pyarrow/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: A PyArrow source build can fetch Arrow C++ dependencies, and its runtime filesystem APIs can contact cloud storage.
  phase: both
aliases: []
registry: pypi/pyarrow
dependencies: []
id: "pyarrow"
name: "pyarrow"
kind: "package"
ecosystem: "pypi"
vendor: "apache"
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: CMake fetches third-party libraries when building Arrow C++ with bundled dependencies. A prebuilt wheel avoids that build. Cloud filesystem use is explicit.
  sources:
    - url: https://arrow.apache.org/docs/developers/python/building.html
      title: pyarrow 26.0.1 network behavior
      accessed: 2026-12-10
      published: null
      quote: the Arrow C++ build chain may still be able to download and compile them
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Public-key authentication for this path has not been assessed.
  sources: []
summary: A PyArrow source build can fetch Arrow C++ dependencies, and its runtime filesystem APIs can contact cloud storage.
last_verified: 2026-12-10
confidence: "primary"
---

A PyArrow source build can fetch Arrow C++ dependencies, and its runtime filesystem APIs can contact cloud storage.

CMake fetches third-party libraries when building Arrow C++ with bundled dependencies. A prebuilt wheel avoids that build. Cloud filesystem use is explicit.
