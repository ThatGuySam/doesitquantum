---
schema_version: 3
description: webencodings maps web character encoding labels to Python codecs.
description_source: https://raw.githubusercontent.com/CourtBouillon/webencodings/v0.6.1/README.rst
latest_known_version: 0.6.1
latest_known_version_source: https://pypi.org/pypi/webencodings/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The maintenance script downloads an encoding table to regenerate the local module.
  phase: build
aliases: []
registry: pypi/webencodings
id: webencodings
name: webencodings
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The script starts with an HTTP URL. The final transport and any key exchange are unverified.
  sources:
    - url: https://raw.githubusercontent.com/CourtBouillon/webencodings/v0.6.1/README.rst
      title: webencodings 0.6.1 README.rst
      published: null
      accessed: 2026-12-29
      quote: |-
        This module has encoding labels and BOM detection, but the actual implementation for
        encoders and decoders is Python’s.
    - url: https://raw.githubusercontent.com/CourtBouillon/webencodings/v0.6.1/mklabels.py
      title: webencodings 0.6.1 mklabels.py
      published: null
      accessed: 2026-12-29
      quote: print(generate('http://encoding.spec.whatwg.org/encodings.json'))
    - url: https://raw.githubusercontent.com/CourtBouillon/webencodings/v0.6.1/mklabels.py
      title: webencodings 0.6.1 mklabels.py
      published: null
      accessed: 2026-12-29
      quote: json.loads(urlopen(url).read().decode('ascii'))
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The generator does not establish which signature algorithms protect the download.
  sources:
    - url: https://raw.githubusercontent.com/CourtBouillon/webencodings/v0.6.1/README.rst
      title: webencodings 0.6.1 README.rst
      published: null
      accessed: 2026-12-29
      quote: |-
        This module has encoding labels and BOM detection, but the actual implementation for
        encoders and decoders is Python’s.
    - url: https://raw.githubusercontent.com/CourtBouillon/webencodings/v0.6.1/mklabels.py
      title: webencodings 0.6.1 mklabels.py
      published: null
      accessed: 2026-12-29
      quote: print(generate('http://encoding.spec.whatwg.org/encodings.json'))
    - url: https://raw.githubusercontent.com/CourtBouillon/webencodings/v0.6.1/mklabels.py
      title: webencodings 0.6.1 mklabels.py
      published: null
      accessed: 2026-12-29
      quote: json.loads(urlopen(url).read().decode('ascii'))
summary: Encoding lookup is local. Regenerating the label table fetches data from WHATWG, with the final transport unverified.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: pypi/furo
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/webencodings/0.6.1/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/webencodings/0.6.1/json
    basis: declared
    phase: build
  - target: pypi/ruff
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/webencodings/0.6.1/json
    basis: declared
    phase: build
  - target: pypi/sphinx
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/webencodings/0.6.1/json
    basis: declared
    phase: build
upstream_url: https://github.com/CourtBouillon/webencodings
---

Encoding lookup is local. Regenerating the label table fetches data from WHATWG, with the final transport unverified.
