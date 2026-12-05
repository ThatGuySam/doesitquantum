---
schema_version: 3
description: Pandas provides Python data structures for analyzing tables and time series.
description_source: https://pypi.org/pypi/pandas/json
latest_known_version: 3.1.2
latest_known_version_source: https://pypi.org/pypi/pandas/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases: []
registry: pypi/pandas
dependencies:
  - target: pypi/adbc-driver-postgresql
    constraint: ">=1.7.0"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/adbc-driver-sqlite
    constraint: ">=1.7.0"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/beautifulsoup4
    constraint: ">=4.13.4"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/bottleneck
    constraint: ">=1.5.0"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/fastparquet
    constraint: ">=2024.11.0"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/fsspec
    constraint: ">=2025.7.0"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/gcsfs
    constraint: ">=2025.7.0"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/html5lib
    constraint: ">=1.1"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/jinja2
    constraint: ">=3.1.6"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/lxml
    constraint: ">=6.0.0"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/matplotlib
    constraint: ">=3.10.5"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/numba
    constraint: ">=0.61.2"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/numexpr
    constraint: "!=2.14.1,>=2.11.0"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/numpy
    constraint: ">=2.0.2"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/numpy
    constraint: ">=2.3.3"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/odfpy
    constraint: ">=1.4.1"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/openpyxl
    constraint: ">=3.1.5"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/pandas
    constraint: "[aws,clipboard,compression,computation,excel,feather,fss,gcp,hdf5,html,iceberg,mysql,output-formatting,parquet,performance,plot,postgresql,pyarrow,spss,sql-other,test,timezone,xml]"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/pandas
    constraint: "[pyarrow]"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/psycopg2
    constraint: ">=2.9.10"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/pyarrow
    constraint: ">=16.0.0"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/pyiceberg
    constraint: ">=0.9.1"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/pymysql
    constraint: ">=1.1.1"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/pyqt5
    constraint: ">=5.15.11"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/pyreadstat
    constraint: ">=1.3.0"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/python-calamine
    constraint: ">=0.4.0"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/python-dateutil
    constraint: ">=2.9.0"
    usage: runtime
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/pytz
    constraint: ">=2020.1"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/pyxlsb
    constraint: ">=1.0.10"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/qtpy
    constraint: ">=2.4.3"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/s3fs
    constraint: ">=2025.7.0"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/scipy
    constraint: ">=1.16.1"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/sqlalchemy
    constraint: ">=2.0.42"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/tables
    constraint: ">=3.10.2"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/tabulate
    constraint: ">=0.9.0"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/tzdata
    constraint: "*"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/xarray
    constraint: ">=2025.7.1"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/xlrd
    constraint: ">=2.0.2"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/xlsxwriter
    constraint: ">=3.2.5"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
  - target: pypi/zstandard
    constraint: ">=0.23.0"
    usage: possible
    source: https://pypi.org/pypi/pandas/json
id: "pandas"
name: "pandas"
kind: "package"
ecosystem: "pypi"
vendor: "pandas-dev"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/pandas/json"
      title: "PyPI publisher metadata for pandas"
      published: null
      accessed: "2026-12-03"
      quote: "Powerful data structures for data analysis, time series, and statistics"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/pandas/json"
      title: "PyPI publisher metadata for pandas"
      published: null
      accessed: "2026-12-03"
      quote: "Powerful data structures for data analysis, time series, and statistics"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
