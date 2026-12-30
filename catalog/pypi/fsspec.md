---
schema_version: 3
description: File-system specification.
description_source: https://pypi.org/pypi/fsspec/json
latest_known_version: 2026.9.0
latest_known_version_source: https://pypi.org/pypi/fsspec/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/fsspec
id: "fsspec"
name: "fsspec"
kind: "package"
ecosystem: "pypi"
vendor: "Project maintainers"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The built-in HTTPS filesystem passes requests to aiohttp. Other URL schemes can select different backends. The selected backend, TLS provider and peer group policy are needed.
  sources:
    - id: search-key-exchange-1
      url: https://raw.githubusercontent.com/fsspec/filesystem_spec/2026.9.0/fsspec/implementations/http.py
      title: fsspec 2026.9.0 HTTP filesystem
      published: null
      accessed: 2026-12-11
      quote: return aiohttp.ClientSession(**kwargs)
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The built-in HTTPS filesystem passes requests to aiohttp. A signature verdict depends on the selected filesystem backend, TLS provider and remote certificate.
  sources:
    - id: search-signatures-1
      url: https://raw.githubusercontent.com/fsspec/filesystem_spec/2026.9.0/fsspec/implementations/http.py
      title: fsspec 2026.9.0 HTTP filesystem
      published: null
      accessed: 2026-12-11
      quote: return aiohttp.ClientSession(**kwargs)
summary: fsspec delegates HTTPS to aiohttp. Post-quantum support depends on the configured TLS provider and peer. Other filesystems use different transports.
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/fsspec/json
    title: PyPI publisher metadata for fsspec
    published: null
    accessed: 2026-12-03
    quote: File-system specification
    id: key-exchange-1
  - url: https://pypi.org/pypi/fsspec/json
    title: PyPI publisher metadata for fsspec
    published: null
    accessed: 2026-12-03
    quote: File-system specification
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/fsspec/2026.9.0/json
    title: fsspec 2026.9.0 registry dependency declaration
    quote: aiohttp!=4.0.0a0,!=4.0.0a1
    published: null
    accessed: 2026-12-03
  - id: trace-provider-4
    url: https://raw.githubusercontent.com/fsspec/filesystem_spec/2026.9.0/fsspec/implementations/http.py
    title: fsspec HTTP filesystem
    published: null
    accessed: 2026-12-10
    quote: aiohttp.ClientSession
scopes:
  - id: tls
    label: fsspec HTTP filesystem transport
    operation: tls
    plane: data
    applies_when: fsspec delegates HTTPS to aiohttp. Post-quantum support depends on the configured TLS provider and peer. Other filesystems use different transports.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        source_refs:
          - search-key-exchange-1
        note: The built-in HTTPS filesystem passes requests to aiohttp. Other URL schemes can select different backends. The selected backend, TLS provider and peer group policy are needed.
        status: unknown
      - role: client
        capability: signatures
        source_refs:
          - search-signatures-1
        note: The built-in HTTPS filesystem passes requests to aiohttp. A signature verdict depends on the selected filesystem backend, TLS provider and remote certificate.
        status: unknown
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: aiohttp
        target: pypi/aiohttp
        version_constraint: aiohttp!=4.0.0a0,!=4.0.0a1; extra == "http"
        applies_when: Check optional filesystem backends such as aiohttp or s3fs for the effective algorithms.
        feature: Optional HTTP filesystem transport
        source_refs:
          - registry-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The 2026.9.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
  - id: trace-2
    label: fsspec HTTP filesystem
    operation: tls
    plane: data
    applies_when: HTTPS access through the HTTP filesystem implementation.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-4
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: pypi/aiohttp
        version_constraint: aiohttp used by the HTTP filesystem
        applies_when: HTTPS access through the HTTP filesystem implementation.
        feature: fsspec HTTP filesystem
        source_refs:
          - trace-provider-4
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: pypi/aiohttp
        version_constraint: aiohttp used by the HTTP filesystem
        applies_when: HTTPS access through the HTTP filesystem implementation.
        feature: fsspec HTTP filesystem
        source_refs:
          - trace-provider-4
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: pypi/adlfs
    constraint: ; extra == "abfs"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/adlfs
    constraint: ; extra == "adl"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/adlfs
    constraint: ; extra == "full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/adlfs
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/aiobotocore
    constraint: <3.0.0,>=2.5.4; extra == "test-downstream"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/aiohttp
    constraint: '!=4.0.0a0,!=4.0.0a1; extra == "full"'
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/aiohttp
    constraint: '!=4.0.0a0,!=4.0.0a1; extra == "http"'
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/aiohttp
    constraint: '!=4.0.0a0,!=4.0.0a1; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
    phase: build
  - target: pypi/aiohttp
    constraint: '!=4.0.0a0,!=4.0.0a1; extra == "test-full"'
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/backports-zstd
    constraint: ; python_version < "3.14" and extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/cloudpickle
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/dask
    constraint: ; extra == "dask"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/dask
    constraint: ; extra == "full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/dask
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/dask
    constraint: '[dataframe,test]; extra == "test-downstream"'
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/distributed
    constraint: ; extra == "dask"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/distributed
    constraint: ; extra == "full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/distributed
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/dropbox
    constraint: ; extra == "dropbox"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/dropbox
    constraint: ; extra == "full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/dropbox
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/dropboxdrivefs
    constraint: ; extra == "dropbox"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/dropboxdrivefs
    constraint: ; extra == "full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/dropboxdrivefs
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/fastparquet
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/fusepy
    constraint: ; extra == "full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/fusepy
    constraint: ; extra == "fuse"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/fusepy
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/gcsfs
    constraint: '>=2026.4.0; extra == "full"'
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/gcsfs
    constraint: '>=2026.4.0; extra == "gcs"'
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/gcsfs
    constraint: '>=2026.4.0; extra == "gs"'
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/gcsfs
    constraint: '>=2026.4.0; extra == "test-full"'
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/jinja2
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/kerchunk
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/libarchive-c
    constraint: ; extra == "full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/libarchive-c
    constraint: ; extra == "libarchive"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/libarchive-c
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/lz4
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/moto
    constraint: '[server]<5,>4; extra == "test-downstream"'
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/notebook
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/numpy
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
    phase: build
  - target: pypi/numpy
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/numpydoc
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
    phase: build
  - target: pypi/ocifs
    constraint: ; extra == "full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/ocifs
    constraint: ; extra == "oci"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/ocifs
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/pandas
    constraint: <3.0.0; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/panel
    constraint: ; extra == "full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/panel
    constraint: ; extra == "gui"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/panel
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/paramiko
    constraint: ; extra == "full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/paramiko
    constraint: ; extra == "sftp"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/paramiko
    constraint: ; extra == "ssh"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/paramiko
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/pre-commit
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
    phase: build
  - target: pypi/pyarrow
    constraint: '>=1; extra == "arrow"'
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/pyarrow
    constraint: '>=1; extra == "full"'
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/pyarrow
    constraint: '>=1; extra == "hdfs"'
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/pyarrow
    constraint: '>=1; extra == "test-full"'
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/pyftpdlib
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/pygit2
    constraint: ; extra == "full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/pygit2
    constraint: ; extra == "git"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/pygit2
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/pytest
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/pytest-asyncio
    constraint: '!=0.22.0; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-asyncio
    constraint: '!=0.22.0; extra == "test-full"'
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/pytest-benchmark
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-benchmark
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/pytest-cov
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/pytest-mock
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-mock
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/pytest-recording
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-recording
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/pytest-rerunfailures
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-rerunfailures
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/pytest-timeout
    constraint: ; extra == "test-downstream"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/python-snappy
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/requests
    constraint: ; extra == "dropbox"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/requests
    constraint: ; extra == "full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/requests
    constraint: ; extra == "github"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/requests
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
    phase: build
  - target: pypi/requests
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/ruff
    constraint: '>=0.5; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
    phase: build
  - target: pypi/s3fs
    constraint: '>=2026.6.0; extra == "full"'
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/s3fs
    constraint: '>=2026.6.0; extra == "s3"'
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/s3fs
    constraint: '>=2026.6.0; extra == "test-full"'
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/smbprotocol
    constraint: ; extra == "full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/smbprotocol
    constraint: ; extra == "smb"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/smbprotocol
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/sphinx
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx-design
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx-rtd-theme
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
    phase: build
  - target: pypi/tqdm
    constraint: ; extra == "full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/tqdm
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/tqdm
    constraint: ; extra == "tqdm"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/urllib3
    constraint: ; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/xarray
    constraint: ; extra == "test-downstream"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/yarl
    constraint: ; extra == "doc"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
    phase: build
  - target: pypi/zarr
    constraint: ; extra == "test-downstream"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/zarr
    constraint: <3.2.0; extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
  - target: pypi/zstandard
    constraint: ; python_version < "3.14" and extra == "test-full"
    usage: possible
    source: https://pypi.org/pypi/fsspec/2026.9.0/json
    basis: declared
---

fsspec delegates HTTPS to aiohttp. Post-quantum support depends on the configured TLS provider and peer. Other filesystems use different transports.
