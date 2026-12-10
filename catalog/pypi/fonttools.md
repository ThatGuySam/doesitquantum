---
schema_version: 3
description: Tools to manipulate font files.
description_source: https://pypi.org/pypi/fonttools/json
latest_known_version: 4.69.1
latest_known_version_source: https://pypi.org/pypi/fonttools/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Reads, writes and manipulates font files locally.
aliases: []
registry: pypi/fonttools
id: fonttools
name: fonttools
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Reads, writes and manipulates font files locally.
last_verified: 2026-12-09
confidence: unverified
dependencies:
  - target: pypi/brotli
    constraint: '>=1.2.1; platform_python_implementation == "CPython" and extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/brotli
    constraint: '>=1.2.1; platform_python_implementation == "CPython" and extra == "woff"'
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/brotlicffi
    constraint: '>=1.2.1.0; platform_python_implementation != "CPython" and extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/brotlicffi
    constraint: '>=1.2.1.0; platform_python_implementation != "CPython" and extra == "woff"'
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/contourpy
    constraint: ; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/contourpy
    constraint: ; extra == "avar"
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/lxml
    constraint: '>=4.0; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/lxml
    constraint: '>=4.0; extra == "lxml"'
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/lz4
    constraint: '>=1.7.4.2; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/lz4
    constraint: '>=1.7.4.2; extra == "graphite"'
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/matplotlib
    constraint: ; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/matplotlib
    constraint: ; extra == "plot"
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/munkres
    constraint: ; platform_python_implementation == "PyPy" and extra == "all"
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/munkres
    constraint: ; platform_python_implementation == "PyPy" and extra == "interpolatable"
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/pycairo
    constraint: ; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/pycairo
    constraint: ; extra == "interpolatable"
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/scipy
    constraint: ; platform_python_implementation != "PyPy" and extra == "all"
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/scipy
    constraint: ; platform_python_implementation != "PyPy" and extra == "avar"
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/scipy
    constraint: ; platform_python_implementation != "PyPy" and extra == "interpolatable"
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/skia-pathops
    constraint: '>=0.5.0; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/skia-pathops
    constraint: '>=0.5.0; extra == "pathops"'
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/sympy
    constraint: ; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/sympy
    constraint: ; extra == "symfont"
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/uharfbuzz
    constraint: '>=0.45.0; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/uharfbuzz
    constraint: '>=0.45.0; extra == "repacker"'
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/unicodedata2
    constraint: '>=18.0.0; python_version <= "3.15" and extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/unicodedata2
    constraint: '>=18.0.0; python_version <= "3.15" and extra == "unicode"'
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/xattr
    constraint: ; sys_platform == "darwin" and extra == "all"
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/xattr
    constraint: ; sys_platform == "darwin" and extra == "type1"
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/zopfli
    constraint: '>=0.1.4; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
  - target: pypi/zopfli
    constraint: '>=0.1.4; extra == "woff"'
    usage: possible
    source: https://pypi.org/pypi/fonttools/4.69.1/json
    basis: declared
---

Reads, writes and manipulates font files locally.
