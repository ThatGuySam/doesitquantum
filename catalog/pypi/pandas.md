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
    constraint: '>=1.7.0; extra == "postgresql"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/adbc-driver-postgresql
    constraint: '>=1.7.0; extra == "sql-other"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/adbc-driver-sqlite
    constraint: '>=1.7.0; extra == "sql-other"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/beautifulsoup4
    constraint: '>=4.13.4; extra == "html"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/bottleneck
    constraint: '>=1.5.0; extra == "performance"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/fastparquet
    constraint: '>=2024.11.0; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/fsspec
    constraint: '>=2025.7.0; extra == "fss"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/gcsfs
    constraint: '>=2025.7.0; extra == "gcp"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/html5lib
    constraint: '>=1.1; extra == "html"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/jinja2
    constraint: '>=3.1.6; extra == "output-formatting"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/lxml
    constraint: '>=6.0.0; extra == "html"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/lxml
    constraint: '>=6.0.0; extra == "xml"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/matplotlib
    constraint: '>=3.10.5; extra == "plot"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/numba
    constraint: '>=0.61.2; extra == "performance"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/numexpr
    constraint: '!=2.14.1,>=2.11.0; extra == "performance"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/numpy
    constraint: '>=2.0.2; python_version < "3.14"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/numpy
    constraint: '>=2.3.3; python_version >= "3.14"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/odfpy
    constraint: '>=1.4.1; extra == "excel"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/openpyxl
    constraint: '>=3.1.5; extra == "excel"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/pandas
    constraint: '[aws,clipboard,compression,computation,excel,feather,fss,gcp,hdf5,html,iceberg,mysql,output-formatting,parquet,performance,plot,postgresql,pyarrow,spss,sql-other,test,timezone,xml]; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/pandas
    constraint: '[pyarrow]; extra == "feather"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/pandas
    constraint: '[pyarrow]; extra == "parquet"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/psycopg2
    constraint: '>=2.9.10; extra == "postgresql"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/pyarrow
    constraint: '>=16.0.0; extra == "pyarrow"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/pyiceberg
    constraint: '>=0.9.1; extra == "iceberg"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/pymysql
    constraint: '>=1.1.1; extra == "mysql"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/pyqt5
    constraint: '>=5.15.11; extra == "clipboard"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/pyreadstat
    constraint: '>=1.3.0; extra == "spss"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/pytest
    constraint: '>=8.3.4; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
    phase: build
  - target: pypi/pytest-xdist
    constraint: '>=3.6.1; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
    phase: build
  - target: pypi/python-calamine
    constraint: '>=0.4.0; extra == "excel"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/python-dateutil
    constraint: ">=2.9.0"
    usage: runtime
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/pytz
    constraint: '>=2020.1; extra == "timezone"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/pyxlsb
    constraint: '>=1.0.10; extra == "excel"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/qtpy
    constraint: '>=2.4.3; extra == "clipboard"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/s3fs
    constraint: '>=2025.7.0; extra == "aws"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/scipy
    constraint: '>=1.16.1; extra == "computation"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/sqlalchemy
    constraint: '>=2.0.42; extra == "mysql"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/sqlalchemy
    constraint: '>=2.0.42; extra == "postgresql"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/sqlalchemy
    constraint: '>=2.0.42; extra == "sql-other"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/tables
    constraint: '>=3.10.2; extra == "hdf5"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/tabulate
    constraint: '>=0.9.0; extra == "output-formatting"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/tzdata
    constraint: ; sys_platform == "emscripten"
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/tzdata
    constraint: ; sys_platform == "win32"
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/xarray
    constraint: '>=2025.7.1; extra == "computation"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/xlrd
    constraint: '>=2.0.2; extra == "excel"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/xlsxwriter
    constraint: '>=3.2.5; extra == "excel"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
  - target: pypi/zstandard
    constraint: '>=0.23.0; extra == "compression"'
    usage: possible
    source: https://pypi.org/pypi/pandas/3.1.2/json
    basis: declared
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
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/pandas-dev/pandas/v3.1.2/pandas/io/common.py
    title: Pandas HTTP data input
    published: null
    accessed: 2026-12-10
    quote: return urllib.request.urlopen(*args, **kwargs)
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: No public-key cryptography in the package’s documented role.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: Pandas HTTP data input
    operation: tls
    plane: data
    applies_when: Reading an HTTPS input through the built-in Python URL opener. Other formats and configured filesystems can select another path.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: runtime/python
        version_constraint: CPython urllib and ssl
        applies_when: Reading an HTTPS input through the built-in Python URL opener. Other formats and configured filesystems can select another path.
        feature: Pandas HTTP data input
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: runtime/python
        version_constraint: CPython urllib and ssl
        applies_when: Reading an HTTPS input through the built-in Python URL opener. Other formats and configured filesystems can select another path.
        feature: Pandas HTTP data input
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

No public-key cryptography in the package’s documented role.
