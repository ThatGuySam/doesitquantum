---
schema_version: 3
description: The Docker SDK for Python lets applications manage containers through the Docker Engine API.
description_source: https://pypi.org/pypi/docker/7.2.0/json
latest_known_version: 7.2.0
latest_known_version_source: https://pypi.org/pypi/docker/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The client can connect to a remote Docker Engine over TLS.
aliases: []
registry: pypi/docker
id: docker
name: Docker SDK for Python
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: For a remote TLS connection, the Python client settings and daemon determine the negotiated group.
  sources:
    - url: https://raw.githubusercontent.com/docker/docker-py/7.2.0/docker/api/client.py
      title: Docker SDK for Python 7.2.0 docker/api/client.py
      published: null
      accessed: 2026-12-29
      quote: |-
        tls (bool or :py:class:`~docker.tls.TLSConfig`): Enable TLS. Pass
                    ``True`` to enable it with default options, or pass a
                    :py:class:`~docker.tls.TLSConfig` object to use custom
                    configuration.
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The TLS configuration and the daemon’s certificate chain determine authentication.
  sources:
    - url: https://raw.githubusercontent.com/docker/docker-py/7.2.0/docker/api/client.py
      title: Docker SDK for Python 7.2.0 docker/api/client.py
      published: null
      accessed: 2026-12-29
      quote: |-
        tls (bool or :py:class:`~docker.tls.TLSConfig`): Enable TLS. Pass
                    ``True`` to enable it with default options, or pass a
                    :py:class:`~docker.tls.TLSConfig` object to use custom
                    configuration.
summary: The client supports TLS for remote Docker Engine connections. The negotiated group and certificate signatures remain unknown.
last_verified: 2026-12-29
confidence: unverified
upstream_url: https://github.com/docker/docker-py
dependencies:
  - target: pypi/coverage
    constraint: ==7.2.7; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/docker/7.2.0/json
    basis: declared
    phase: build
  - target: pypi/myst-parser
    constraint: ==0.18.0; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/docker/7.2.0/json
    basis: declared
    phase: build
  - target: pypi/paramiko
    constraint: '>=2.4.3; extra == "ssh"'
    usage: possible
    source: https://pypi.org/pypi/docker/7.2.0/json
    basis: declared
  - target: pypi/pytest
    constraint: ==7.4.2; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/docker/7.2.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: ==4.1.0; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/docker/7.2.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-timeout
    constraint: ==2.1.0; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/docker/7.2.0/json
    basis: declared
    phase: build
  - target: pypi/pywin32
    constraint: '>=304; sys_platform == "win32"'
    usage: possible
    source: https://pypi.org/pypi/docker/7.2.0/json
    basis: declared
  - target: pypi/requests
    constraint: ">=2.26.0"
    usage: runtime
    source: https://pypi.org/pypi/docker/7.2.0/json
    basis: declared
  - target: pypi/ruff
    constraint: ==0.1.8; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/docker/7.2.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx
    constraint: ==5.1.1; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/docker/7.2.0/json
    basis: declared
    phase: build
  - target: pypi/urllib3
    constraint: ">=1.26.0"
    usage: runtime
    source: https://pypi.org/pypi/docker/7.2.0/json
    basis: declared
  - target: pypi/websocket-client
    constraint: '>=1.3.0; extra == "websockets"'
    usage: possible
    source: https://pypi.org/pypi/docker/7.2.0/json
    basis: declared
---

The client supports TLS for remote Docker Engine connections. The negotiated group and certificate signatures remain unknown.

Applications can use the default local socket or configure a remote daemon. This review covers the SDK connection to the daemon.
