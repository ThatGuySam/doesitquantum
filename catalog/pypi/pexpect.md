---
schema_version: 3
description: Pexpect lets Python applications control interactive programs and respond to their output.
description_source: https://pypi.org/pypi/pexpect/4.9.0/json
latest_known_version: 4.9.0
latest_known_version_source: https://pypi.org/pypi/pexpect/json
latest_known_version_checked: 2026-12-30
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The package can run a network client as a child process selected by the caller.
  phase: runtime
aliases: []
registry: pypi/pexpect
id: pexpect
name: Pexpect
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The pxssh login method defaults to ssh and accepts a different client through cmd. The child program negotiates any remote key exchange with the peer.
  sources:
    - url: https://pypi.org/pypi/pexpect/4.9.0/json
      title: Pexpect 4.9.0 release description
      published: null
      accessed: 2026-12-28
      quote: Pexpect is a pure Python module for spawning child applications
    - url: https://pypi.org/pypi/pexpect/4.9.0/json
      title: Pexpect 4.9.0 interactive programs
      published: null
      accessed: 2026-12-28
      quote: Pexpect can be used for automating interactive applications such as ssh
    - url: https://raw.githubusercontent.com/pexpect/pexpect/4.9/pexpect/pxssh.py
      title: "Pexpect pxssh login parameters"
      published: null
      accessed: 2026-12-30
      quote: "ssh_config=None, cmd='ssh')"
    - url: https://raw.githubusercontent.com/pexpect/pexpect/4.9/pexpect/pxssh.py
      title: "Pexpect pxssh client selection"
      published: null
      accessed: 2026-12-30
      quote: "Alter the ``cmd`` to change the ssh client used"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The selected program and the remote peer determine the authentication mechanism.
  sources:
    - url: https://pypi.org/pypi/pexpect/4.9.0/json
      title: Pexpect 4.9.0 release description
      published: null
      accessed: 2026-12-28
      quote: Pexpect is a pure Python module for spawning child applications
    - url: https://pypi.org/pypi/pexpect/4.9.0/json
      title: Pexpect 4.9.0 interactive programs
      published: null
      accessed: 2026-12-28
      quote: Pexpect can be used for automating interactive applications such as ssh
summary: For remote sessions, the selected child program controls the connection. Key exchange and peer signatures remain unknown.
last_verified: 2026-12-30
confidence: unverified
upstream_url: https://github.com/pexpect/pexpect
dependencies:
  - target: pypi/ptyprocess
    constraint: (>=0.5)
    usage: runtime
    source: https://pypi.org/pypi/pexpect/4.9.0/json
    basis: declared
---

For remote sessions, the selected child program controls the connection. Key exchange and peer signatures remain unknown.

This review covers interactive network clients launched through Pexpect. Local terminal interactions do not establish a remote transport.
