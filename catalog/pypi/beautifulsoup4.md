---
schema_version: 3
description: Screen-scraping library.
description_source: https://pypi.org/pypi/beautifulsoup4/json
latest_known_version: 4.15.0
latest_known_version_source: https://pypi.org/pypi/beautifulsoup4/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Parses HTML/XML documents supplied by the caller; it does not fetch pages itself.
aliases: []
registry: pypi/beautifulsoup4
id: beautifulsoup4
name: beautifulsoup4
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
summary: Parses HTML/XML documents supplied by the caller; it does not fetch pages itself.
last_verified: 2026-12-09
confidence: unverified
dependencies:
  - target: pypi/cchardet
    constraint: ; extra == "cchardet"
    usage: possible
    source: https://pypi.org/pypi/beautifulsoup4/4.15.0/json
    basis: declared
  - target: pypi/chardet
    constraint: ; extra == "chardet"
    usage: possible
    source: https://pypi.org/pypi/beautifulsoup4/4.15.0/json
    basis: declared
  - target: pypi/charset-normalizer
    constraint: ; extra == "charset-normalizer"
    usage: possible
    source: https://pypi.org/pypi/beautifulsoup4/4.15.0/json
    basis: declared
  - target: pypi/html5lib
    constraint: ; extra == "html5lib"
    usage: possible
    source: https://pypi.org/pypi/beautifulsoup4/4.15.0/json
    basis: declared
  - target: pypi/lxml
    constraint: ; extra == "lxml"
    usage: possible
    source: https://pypi.org/pypi/beautifulsoup4/4.15.0/json
    basis: declared
  - target: pypi/soupsieve
    constraint: ">=1.6.1"
    usage: runtime
    source: https://pypi.org/pypi/beautifulsoup4/4.15.0/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: ">=4.0.0"
    usage: runtime
    source: https://pypi.org/pypi/beautifulsoup4/4.15.0/json
    basis: declared
---

Parses HTML/XML documents supplied by the caller; it does not fetch pages itself.
