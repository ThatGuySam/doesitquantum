---
schema_version: 3
description: ptyprocess runs a child process in a pseudo-terminal and exchanges input and output with it.
description_source: https://raw.githubusercontent.com/pexpect/ptyprocess/0.7.0/README.rst
latest_known_version: 0.7.0
latest_known_version_source: https://pypi.org/pypi/ptyprocess/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The library connects a child process to a local pseudo-terminal.
aliases: []
registry: pypi/ptyprocess
id: ptyprocess
name: ptyprocess
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: A local pseudo-terminal performs no network handshake.
  sources:
    - url: https://raw.githubusercontent.com/pexpect/ptyprocess/0.7.0/README.rst
      title: ptyprocess 0.7.0 README.rst
      published: null
      accessed: 2026-12-29
      quote: |-
        Launch a subprocess in a pseudo terminal (pty), and interact with both the
        process and its pty.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Terminal I/O does not create or verify digital signatures.
  sources:
    - url: https://raw.githubusercontent.com/pexpect/ptyprocess/0.7.0/README.rst
      title: ptyprocess 0.7.0 README.rst
      published: null
      accessed: 2026-12-29
      quote: |-
        Launch a subprocess in a pseudo terminal (pty), and interact with both the
        process and its pty.
summary: The pseudo-terminal is local. A program launched inside it can choose its own network protocol.
last_verified: 2026-12-29
confidence: primary
dependencies: []
upstream_url: https://github.com/pexpect/ptyprocess
---

The pseudo-terminal is local. A program launched inside it can choose its own network protocol.
