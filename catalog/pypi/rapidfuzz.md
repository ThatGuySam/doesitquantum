---
schema_version: 3
description: RapidFuzz compares strings and computes edit distances in Python.
description_source: https://pypi.org/pypi/rapidfuzz/4.0.1/json
latest_known_version: 4.1.0
latest_known_version_source: https://pypi.org/pypi/rapidfuzz/json
latest_known_version_checked: 2027-01-02
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The benchmark script queries PyPI and the data generator can download Unicode files.
  phase: build
aliases: []
registry: pypi/rapidfuzz
id: rapidfuzz
name: RapidFuzz
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The development scripts use HTTPS without documenting a negotiated group.
  sources:
    - url: https://pypi.org/pypi/rapidfuzz/4.0.1/json
      title: rapidfuzz 4.0.1 release description
      published: 2026-12-18
      accessed: 2026-12-28
      quote: Fuzzy string matching and edit distances at C++ speed
    - url: https://raw.githubusercontent.com/rapidfuzz/RapidFuzz/v4.0.1/bench/common.py
      title: rapidfuzz 4.0.1 bench/common.py
      published: null
      accessed: 2026-12-29
      quote: |-
        url = f"https://pypi.org/pypi/{package_name}/json"
            data = json.load(urlopen(url))
    - url: https://raw.githubusercontent.com/rapidfuzz/RapidFuzz/v4.0.1/tools/unicodedata/makeunicodedata.py
      title: rapidfuzz 4.0.1 tools/unicodedata/makeunicodedata.py
      published: null
      accessed: 2026-12-29
      quote: https://www.unicode.org/Public/%s/ucd/
    - url: https://raw.githubusercontent.com/rapidfuzz/RapidFuzz/v4.0.1/tools/unicodedata/makeunicodedata.py
      title: rapidfuzz 4.0.1 tools/unicodedata/makeunicodedata.py
      published: null
      accessed: 2026-12-29
      quote: urllib.request.urlretrieve(url, filename=local)
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The download code does not identify the certificate signature algorithms.
  sources:
    - url: https://pypi.org/pypi/rapidfuzz/4.0.1/json
      title: rapidfuzz 4.0.1 release description
      published: 2026-12-18
      accessed: 2026-12-28
      quote: Fuzzy string matching and edit distances at C++ speed
    - url: https://raw.githubusercontent.com/rapidfuzz/RapidFuzz/v4.0.1/bench/common.py
      title: rapidfuzz 4.0.1 bench/common.py
      published: null
      accessed: 2026-12-29
      quote: |-
        url = f"https://pypi.org/pypi/{package_name}/json"
            data = json.load(urlopen(url))
    - url: https://raw.githubusercontent.com/rapidfuzz/RapidFuzz/v4.0.1/tools/unicodedata/makeunicodedata.py
      title: rapidfuzz 4.0.1 tools/unicodedata/makeunicodedata.py
      published: null
      accessed: 2026-12-29
      quote: https://www.unicode.org/Public/%s/ucd/
    - url: https://raw.githubusercontent.com/rapidfuzz/RapidFuzz/v4.0.1/tools/unicodedata/makeunicodedata.py
      title: rapidfuzz 4.0.1 tools/unicodedata/makeunicodedata.py
      published: null
      accessed: 2026-12-29
      quote: urllib.request.urlretrieve(url, filename=local)
summary: String comparison runs locally. Benchmark and Unicode data downloads use HTTPS with unverified key exchange and signatures.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: pypi/numpy
    constraint: ; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/rapidfuzz/4.1.0/json
    basis: declared
upstream_url: https://github.com/rapidfuzz/RapidFuzz
---

String comparison runs locally. Benchmark and Unicode data downloads use HTTPS with unverified key exchange and signatures.
