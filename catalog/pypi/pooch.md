---
schema_version: 3
description: Pooch retrieves data files using Requests for HTTP and HTTPS downloads.
description_source: https://raw.githubusercontent.com/fatiando/pooch/v1.9.0/pooch/downloaders.py
latest_known_version: 1.9.0
latest_known_version_source: https://pypi.org/pypi/pooch/1.9.0/json
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: Pooch retrieves data files using Requests for HTTP and HTTPS downloads.
  phase: runtime
aliases: []
registry: pypi/pooch
id: pooch
name: Pooch
kind: package
ecosystem: pypi
vendor: Fatiando a Terra
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  algorithm: null
  note: HTTPS uses the installed Requests transport and Python TLS configuration.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/fatiando/pooch/v1.9.0/pooch/downloaders.py
      title: Pooch 1.9.0 downloader
      published: null
      accessed: 2026-12-10
      quote: response = requests.get(url, timeout=timeout, **kwargs)
signatures:
  status: unknown
  algorithm: null
  note: HTTPS uses the installed Requests transport and Python TLS configuration.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/fatiando/pooch/v1.9.0/pooch/downloaders.py
      title: Pooch 1.9.0 downloader
      published: null
      accessed: 2026-12-10
      quote: response = requests.get(url, timeout=timeout, **kwargs)
summary: Pooch retrieves data files using Requests for HTTP and HTTPS downloads.
last_verified: 2026-12-11
confidence: primary
dependencies:
  - target: pypi/packaging
    constraint: ">=20.0"
    usage: runtime
    source: https://pypi.org/pypi/pooch/1.9.0/json
    basis: declared
  - target: pypi/paramiko
    constraint: '>=2.7.0; extra == "sftp"'
    usage: possible
    source: https://pypi.org/pypi/pooch/1.9.0/json
    basis: declared
    phase: runtime
    scope: The optional SFTP downloader opens a Paramiko transport.
  - target: pypi/platformdirs
    constraint: ">=2.5.0"
    usage: runtime
    source: https://pypi.org/pypi/pooch/1.9.0/json
    basis: declared
  - target: pypi/pytest-httpserver
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/pooch/1.9.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-localftpserver
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/pooch/1.9.0/json
    basis: declared
    phase: build
  - target: pypi/requests
    constraint: ">=2.19.0"
    usage: runtime
    source: https://pypi.org/pypi/pooch/1.9.0/json
    basis: declared
  - target: pypi/tqdm
    constraint: <5.0.0,>=4.41.0; extra == "progress"
    usage: possible
    source: https://pypi.org/pypi/pooch/1.9.0/json
    basis: declared
  - target: pypi/xxhash
    constraint: '>=1.4.3; extra == "xxhash"'
    usage: possible
    source: https://pypi.org/pypi/pooch/1.9.0/json
    basis: declared
scope_sources:
  - id: p1
    url: https://raw.githubusercontent.com/fatiando/pooch/v1.9.0/pooch/downloaders.py
    title: Pooch 1.9.0 downloaders
    published: null
    accessed: 2026-12-29
    quote: '"https": HTTPDownloader,'
  - id: p2
    url: https://raw.githubusercontent.com/fatiando/pooch/v1.9.0/pooch/downloaders.py
    title: Pooch 1.9.0 downloaders
    published: null
    accessed: 2026-12-29
    quote: response = requests.get(url, timeout=timeout, **kwargs)
  - id: pmeta1
    url: https://raw.githubusercontent.com/fatiando/pooch/v1.9.0/pyproject.toml
    title: Pooch 1.9.0 package metadata
    published: null
    accessed: 2026-12-29
    quote: '"requests >= 2.19.0",'
  - id: p3
    url: https://raw.githubusercontent.com/fatiando/pooch/v1.9.0/pooch/downloaders.py
    title: Pooch 1.9.0 downloaders
    published: null
    accessed: 2026-12-29
    quote: '"sftp": SFTPDownloader,'
  - id: p4
    url: https://raw.githubusercontent.com/fatiando/pooch/v1.9.0/pooch/downloaders.py
    title: Pooch 1.9.0 downloaders
    published: null
    accessed: 2026-12-29
    quote: connection = paramiko.Transport(sock=(parsed_url["netloc"], self.port))
  - id: p5
    url: https://raw.githubusercontent.com/fatiando/pooch/v1.9.0/pooch/downloaders.py
    title: Pooch 1.9.0 downloaders
    published: null
    accessed: 2026-12-29
    quote: sftp = paramiko.SFTPClient.from_transport(connection)
  - id: pmeta2
    url: https://raw.githubusercontent.com/fatiando/pooch/v1.9.0/pyproject.toml
    title: Pooch 1.9.0 package metadata
    published: null
    accessed: 2026-12-29
    quote: sftp = ["paramiko>=2.7.0"]
  - id: pmeta3
    url: https://raw.githubusercontent.com/fatiando/pooch/v1.9.0/pyproject.toml
    title: Pooch 1.9.0 package metadata
    published: null
    accessed: 2026-12-29
    quote: test = ["pytest-httpserver", "pytest-localftpserver"]
headline_scope: https
scopes:
  - id: https
    label: Pooch HTTPS downloads
    operation: tls
    plane: data
    applies_when: Pooch 1.9.0 downloads an HTTPS URL using HTTPDownloader.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - p1
      - p2
      - pmeta1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs:
          - p1
          - p2
          - pmeta1
        note: The installed Requests stack and the peer determine the TLS group.
      - role: client
        capability: signatures
        status: unknown
        source_refs:
          - p1
          - p2
          - pmeta1
        note: Server authentication depends on the installed HTTPS client, certificate settings and peer.
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: client-exchange
        role: client
        capability: key_exchange
        group: tls
        target: pypi/requests
        version_constraint: ">=2.19.0"
        applies_when: Pooch 1.9.0 downloads an HTTPS URL using HTTPDownloader.
        feature: Pooch HTTPS downloads
        source_refs:
          - p1
          - p2
          - pmeta1
        selection: selected
        evaluation:
          status: unresolved
          note: The installed Requests stack and the peer determine the TLS group.
      - id: client-authentication
        role: client
        capability: signatures
        group: tls
        target: pypi/requests
        version_constraint: ">=2.19.0"
        applies_when: Pooch 1.9.0 downloads an HTTPS URL using HTTPDownloader.
        feature: Pooch HTTPS downloads
        source_refs:
          - p1
          - p2
          - pmeta1
        selection: selected
        evaluation:
          status: unresolved
          note: Server authentication depends on the installed HTTPS client, certificate settings and peer.
  - id: sftp
    label: Optional SFTP downloads
    operation: ssh
    plane: data
    applies_when: Pooch 1.9.0 uses SFTPDownloader with Paramiko installed.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - p3
      - p4
      - p5
      - pmeta2
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs:
          - p3
          - p4
          - p5
          - pmeta2
        note: The optional SFTP extra leaves the Paramiko version and SSH peer unspecified.
      - role: client
        capability: signatures
        status: unknown
        source_refs:
          - p3
          - p4
          - p5
          - pmeta2
        note: The SFTP call alone leaves the negotiated host key algorithm and verification policy unresolved.
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: client-exchange
        role: client
        capability: key_exchange
        group: ssh
        target: pypi/paramiko
        version_constraint: ">=2.7.0"
        applies_when: Pooch 1.9.0 uses SFTPDownloader with Paramiko installed.
        feature: Optional SFTP downloads
        source_refs:
          - p3
          - p4
          - p5
          - pmeta2
        selection: selected
        evaluation:
          status: unresolved
          note: The optional SFTP extra leaves the Paramiko version and SSH peer unspecified.
      - id: client-authentication
        role: client
        capability: signatures
        group: ssh
        target: pypi/paramiko
        version_constraint: ">=2.7.0"
        applies_when: Pooch 1.9.0 uses SFTPDownloader with Paramiko installed.
        feature: Optional SFTP downloads
        source_refs:
          - p3
          - p4
          - p5
          - pmeta2
        selection: selected
        evaluation:
          status: unresolved
          note: The SFTP call alone leaves the negotiated host key algorithm and verification policy unresolved.
---

Pooch retrieves data files using Requests for HTTP and HTTPS downloads.

[HTTP downloader implementation](https://raw.githubusercontent.com/fatiando/pooch/v1.9.0/pooch/downloaders.py)
