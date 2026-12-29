---
schema_version: 3
description: sqlparse splits, parses and formats SQL statements in Python.
description_source: https://raw.githubusercontent.com/andialbrecht/sqlparse/0.6.1/README.md
latest_known_version: 0.6.1
latest_known_version_source: https://pypi.org/pypi/sqlparse/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The parser operates on SQL text supplied by the caller.
aliases: []
registry: pypi/sqlparse
id: sqlparse
name: sqlparse
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Tokenizing SQL does not connect to a database server.
  sources:
    - url: https://raw.githubusercontent.com/andialbrecht/sqlparse/0.6.1/README.md
      title: sqlparse 0.6.1 README.md
      published: null
      accessed: 2026-12-29
      quote: |-
        sqlparse tokenizes SQL text and groups the parts it recognizes into a tree of
        statements, clauses, identifiers and expressions.
    - url: https://raw.githubusercontent.com/andialbrecht/sqlparse/0.6.1/README.md
      title: sqlparse 0.6.1 README.md
      published: null
      accessed: 2026-12-29
      quote: sqlparse is no longer actively maintained. Version 0.6.1 was its final release.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Parsing a statement does not sign or authenticate it.
  sources:
    - url: https://raw.githubusercontent.com/andialbrecht/sqlparse/0.6.1/README.md
      title: sqlparse 0.6.1 README.md
      published: null
      accessed: 2026-12-29
      quote: |-
        sqlparse tokenizes SQL text and groups the parts it recognizes into a tree of
        statements, clauses, identifiers and expressions.
    - url: https://raw.githubusercontent.com/andialbrecht/sqlparse/0.6.1/README.md
      title: sqlparse 0.6.1 README.md
      published: null
      accessed: 2026-12-29
      quote: sqlparse is no longer actively maintained. Version 0.6.1 was its final release.
summary: sqlparse processes SQL text locally. The maintainer identifies 0.6.1 as the final release.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: pypi/build
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/sqlparse/0.6.1/json
    basis: declared
    phase: build
  - target: pypi/furo
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/sqlparse/0.6.1/json
    basis: declared
    phase: build
  - target: pypi/sphinx
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/sqlparse/0.6.1/json
    basis: declared
    phase: build
upstream_url: https://github.com/andialbrecht/sqlparse
---

sqlparse processes SQL text locally. The maintainer identifies 0.6.1 as the final release.
