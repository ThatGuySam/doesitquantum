---
schema_version: 3
description: Extremely lightweight compatibility layer between dataframe libraries.
description_source: https://pypi.org/pypi/narwhals/json
latest_known_version: 2.31.0
latest_known_version_source: https://pypi.org/pypi/narwhals/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Compatibility layer over dataframe libraries; backends are optional and caller-supplied.
aliases: []
registry: pypi/narwhals
id: narwhals
name: narwhals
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
summary: Compatibility layer over dataframe libraries; backends are optional and caller-supplied.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/narwhals-dev/narwhals
dependencies:
  - target: pypi/cudf-cu12
    constraint: '>=24.10.0; sys_platform == "linux" and extra == "cudf"'
    usage: possible
    source: https://pypi.org/pypi/narwhals/2.31.0/json
    basis: declared
  - target: pypi/dask
    constraint: '[dataframe]>=2024.8; extra == "dask"'
    usage: possible
    source: https://pypi.org/pypi/narwhals/2.31.0/json
    basis: declared
  - target: pypi/duckdb
    constraint: '>=1.1; extra == "duckdb"'
    usage: possible
    source: https://pypi.org/pypi/narwhals/2.31.0/json
    basis: declared
  - target: pypi/ibis-framework
    constraint: '>=6.0.0; extra == "ibis"'
    usage: possible
    source: https://pypi.org/pypi/narwhals/2.31.0/json
    basis: declared
  - target: pypi/modin
    constraint: '>=0.22.0; extra == "modin"'
    usage: possible
    source: https://pypi.org/pypi/narwhals/2.31.0/json
    basis: declared
  - target: pypi/narwhals
    constraint: '[duckdb]; extra == "sql"'
    usage: possible
    source: https://pypi.org/pypi/narwhals/2.31.0/json
    basis: declared
  - target: pypi/narwhals-dask
    constraint: '>=0.1.0; extra == "dask"'
    usage: possible
    source: https://pypi.org/pypi/narwhals/2.31.0/json
    basis: declared
  - target: pypi/packaging
    constraint: '>=21.3; extra == "ibis"'
    usage: possible
    source: https://pypi.org/pypi/narwhals/2.31.0/json
    basis: declared
  - target: pypi/pandas
    constraint: '>=1.5.0; extra == "pandas"'
    usage: possible
    source: https://pypi.org/pypi/narwhals/2.31.0/json
    basis: declared
  - target: pypi/polars
    constraint: '>=0.20.4; extra == "polars"'
    usage: possible
    source: https://pypi.org/pypi/narwhals/2.31.0/json
    basis: declared
  - target: pypi/pyarrow
    constraint: '>=13.0.0; extra == "pyarrow"'
    usage: possible
    source: https://pypi.org/pypi/narwhals/2.31.0/json
    basis: declared
  - target: pypi/pyarrow-hotfix
    constraint: '>=0.7; extra == "ibis"'
    usage: possible
    source: https://pypi.org/pypi/narwhals/2.31.0/json
    basis: declared
  - target: pypi/pyspark
    constraint: '>=3.5.0; extra == "pyspark"'
    usage: possible
    source: https://pypi.org/pypi/narwhals/2.31.0/json
    basis: declared
  - target: pypi/pyspark
    constraint: '[connect]>=3.5.0; extra == "pyspark-connect"'
    usage: possible
    source: https://pypi.org/pypi/narwhals/2.31.0/json
    basis: declared
  - target: pypi/sqlframe
    constraint: '!=3.39.3,>=3.22.0; extra == "sqlframe"'
    usage: possible
    source: https://pypi.org/pypi/narwhals/2.31.0/json
    basis: declared
  - target: pypi/sqlparse
    constraint: '>=0.5.5; extra == "sql"'
    usage: possible
    source: https://pypi.org/pypi/narwhals/2.31.0/json
    basis: declared
---

Compatibility layer over dataframe libraries; backends are optional and caller-supplied.
