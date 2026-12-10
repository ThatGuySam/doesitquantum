---
schema_version: 3
description: Fast, Extensible Progress Meter.
description_source: https://pypi.org/pypi/tqdm/json
latest_known_version: 4.70.1
latest_known_version_source: https://pypi.org/pypi/tqdm/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases: []
registry: pypi/tqdm
dependencies:
  - target: pypi/colorama
    constraint: ; platform_system == "Windows"
    usage: runtime
    source: https://pypi.org/pypi/tqdm/4.70.1/json
    basis: declared
  - target: pypi/envwrap
    constraint: ; extra == "discord"
    usage: possible
    source: https://pypi.org/pypi/tqdm/4.70.1/json
    basis: declared
  - target: pypi/envwrap
    constraint: ; extra == "slack"
    usage: possible
    source: https://pypi.org/pypi/tqdm/4.70.1/json
    basis: declared
  - target: pypi/envwrap
    constraint: ; extra == "telegram"
    usage: possible
    source: https://pypi.org/pypi/tqdm/4.70.1/json
    basis: declared
  - target: pypi/ipywidgets
    constraint: '>=6; extra == "notebook"'
    usage: possible
    source: https://pypi.org/pypi/tqdm/4.70.1/json
    basis: declared
  - target: pypi/requests
    constraint: ; extra == "discord"
    usage: possible
    source: https://pypi.org/pypi/tqdm/4.70.1/json
    basis: declared
  - target: pypi/requests
    constraint: ; extra == "telegram"
    usage: possible
    source: https://pypi.org/pypi/tqdm/4.70.1/json
    basis: declared
  - target: pypi/slack-sdk
    constraint: ; extra == "slack"
    usage: possible
    source: https://pypi.org/pypi/tqdm/4.70.1/json
    basis: declared
id: "tqdm"
name: "tqdm"
kind: "package"
ecosystem: "pypi"
vendor: "tqdm"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/tqdm/json"
      title: "PyPI publisher metadata for tqdm"
      published: null
      accessed: "2026-12-03"
      quote: "Fast, Extensible Progress Meter"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/tqdm/json"
      title: "PyPI publisher metadata for tqdm"
      published: null
      accessed: "2026-12-03"
      quote: "Fast, Extensible Progress Meter"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
