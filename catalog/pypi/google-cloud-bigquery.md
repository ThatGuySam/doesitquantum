---
schema_version: 3
description: Google BigQuery API client library.
description_source: https://pypi.org/pypi/google-cloud-bigquery/json
latest_known_version: 3.47.2
latest_known_version_source: https://pypi.org/pypi/google-cloud-bigquery/json
latest_known_version_checked: 2026-12-13
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The BigQuery client calls Google Cloud APIs over HTTP through the Google API client stack.
aliases: []
registry: pypi/google-cloud-bigquery
id: google-cloud-bigquery
name: google-cloud-bigquery
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The BigQuery client calls Google Cloud APIs over HTTP through the Google API client stack.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/googleapis/google-cloud-python/tree/main/packages/google-cloud-bigquery
dependencies:
  - target: pypi/bigquery-magics
    constraint: '>=0.6.0; extra == "ipython"'
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/db-dtypes
    constraint: <2.0.0,>=1.0.5; extra == "pandas"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/geopandas
    constraint: <2.0.0,>=0.9.0; extra == "geopandas"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/google-api-core
    constraint: "[grpc]<3.0.0,>=2.28.0"
    usage: runtime
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/google-auth
    constraint: "[pyopenssl]<3.0.0,>=2.14.1"
    usage: runtime
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/google-cloud-bigquery
    constraint: '[bigquery_v2,bqstorage,geopandas,ipython,ipywidgets,matplotlib,opentelemetry,pandas,tqdm]; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/google-cloud-bigquery-storage
    constraint: <3.0.0,>=2.43.0; extra == "bqstorage"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/google-cloud-core
    constraint: <3.0.0,>=2.4.1
    usage: runtime
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/google-resumable-media
    constraint: <3.0.0,>=2.0.0
    usage: runtime
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/grpcio
    constraint: <2.0.0,>=1.59.0; extra == "bqstorage"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/grpcio
    constraint: <2.0.0,>=1.59.0; extra == "pandas"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/grpcio
    constraint: <2.0.0,>=1.75.1; python_version >= "3.14" and extra == "bqstorage"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/grpcio
    constraint: <2.0.0,>=1.75.1; python_version >= "3.14" and extra == "pandas"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/ipykernel
    constraint: '>=6.2.0; extra == "ipywidgets"'
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/ipython
    constraint: '>=7.23.1; extra == "ipython"'
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/ipywidgets
    constraint: '>=7.7.1; extra == "ipywidgets"'
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/matplotlib
    constraint: '>=3.10.3; extra == "matplotlib"'
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/opentelemetry-api
    constraint: '>=1.1.0; extra == "opentelemetry"'
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/opentelemetry-instrumentation
    constraint: '>=0.20b0; extra == "opentelemetry"'
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/opentelemetry-sdk
    constraint: '>=1.1.0; extra == "opentelemetry"'
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/packaging
    constraint: ">=24.2.0"
    usage: runtime
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/pandas
    constraint: '>=1.5.0; extra == "pandas"'
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/pandas-gbq
    constraint: '>=0.26.1; extra == "pandas"'
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/proto-plus
    constraint: <2.0.0,>=1.26.1; extra == "bigquery-v2"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/protobuf
    constraint: <8.0.0,>=6.33.5; extra == "bigquery-v2"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/pyarrow
    constraint: '>=10.0.1; extra == "bqstorage"'
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/pyarrow
    constraint: '>=10.0.1; extra == "pandas"'
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/python-dateutil
    constraint: <3.0.0,>=2.8.2; python_version < "3.11"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/python-dateutil
    constraint: <5.0.0,>=2.8.2; python_version >= "3.11"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/requests
    constraint: <3.0.0,>=2.21.0
    usage: runtime
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/shapely
    constraint: <3.0.0,>=1.8.5; extra == "geopandas"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
  - target: pypi/tqdm
    constraint: <5.0.0,>=4.23.4; extra == "tqdm"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-bigquery/3.47.2/json
    basis: declared
---

The BigQuery client calls Google Cloud APIs over HTTP through the Google API client stack.
