---
schema_version: 3
description: sshd is the OpenSSH server daemon that accepts SSH connections.
description_source: https://man.openbsd.org/sshd
latest_known_version: "10.6"
latest_known_version_source: https://www.openssh.org/releasenotes.html
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "openssh-sshd"
name: "OpenSSH sshd"
kind: "server"
ecosystem: "server"
vendor: "OpenBSD"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "9.0"
  algorithm: "sntrup761x25519-sha512, mlkem768x25519-sha256"
  note: "8.0 added experimental opt-in exchange, 9.0 preferred sntrup761, 9.9 added ML-KEM and 10.0 preferred it."
  sources:
    - url: "https://www.openssh.org/txt/release-8.0"
      title: "www.openssh.org/txt/release-8.0"
      published: null
      accessed: "2026-12-03"
      quote: "Add experimental quantum-computing resistant key exchange method"
    - url: "https://www.openssh.org/pq.html"
      title: "OpenSSH: Post-Quantum Cryptography"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0"
    - url: "https://www.openssh.org/pq.html"
      title: "OpenSSH: Post-Quantum Cryptography"
      published: null
      accessed: "2026-12-03"
      quote: "it was made the new default scheme in OpenSSH 10.0"
signatures:
  status: "pq-opt-in"
  since_version: "10.4 (experimental); 10.6 (stable)"
  algorithm: "ssh-mldsa44-ed25519"
  note: "OpenSSH 10.4 required configuration for its experimental scheme. In supported 10.6 builds the server can offer ssh-mldsa44-ed25519 when it has a matching host key and policy allows it. The installer can generate this key automatically. The client must select the algorithm."
  requires:
    - signing-key
  sources:
    - url: "https://www.openssh.org/releasenotes.html"
      title: "OpenSSH: Release Notes"
      published: null
      accessed: "2026-12-03"
      quote: "enable hybrid post-quantum ssh-mldsa44-ed25519 signature algorithm"
    - url: "https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/myproposal.h"
      title: "raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/myproposal.h"
      published: null
      accessed: "2026-12-03"
      quote: "\"ssh-mldsa44-ed25519\""
    - url: "https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/ssh-keygen.c"
      title: "raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/ssh-keygen.c"
      published: null
      accessed: "2026-12-03"
      quote: "{ \"mldsa44-ed25519\", \"MLDSA44-ED25519\","
    - url: "https://www.openssh.org/releasenotes.html"
      title: "OpenSSH: Release Notes"
      published: null
      accessed: "2026-12-03"
      quote: "This scheme is not enabled by default. To use it, you'll need to add it to HostKeyAlgorithms"
    - url: "https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/myproposal.h"
      title: "OpenSSH 10.6p1 shared client and server proposal list"
      published: null
      accessed: "2026-12-29"
      quote: "\"rsa-sha2-512,\" \\\n\t\"rsa-sha2-256,\" \\\n\t\"ssh-mldsa44-ed25519\""
    - url: "https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/ssh-keygen.1"
      title: "OpenSSH 10.6p1 automatic host key creation"
      published: null
      accessed: "2026-12-28"
      quote: "Generate host keys of all default key types (rsa, ecdsa, mldsa44-ed25519 and\ned25519) if they do not already exist."
    - url: "https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/sshd-auth.c"
      title: "OpenSSH 10.6p1 server host key inventory"
      published: null
      accessed: "2026-12-29"
      quote: "key = host_pubkeys[i];\n\t\tif (key == NULL)\n\t\t\tcontinue;"
    - url: "https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/kexgen.c"
      title: "OpenSSH 10.6p1 server host signing"
      published: null
      accessed: "2026-12-29"
      quote: "kex->sign(ssh, server_host_private, server_host_public,"
summary: "OpenSSH 10.6 can offer a hybrid host signature with a matching server key. Key exchange is negotiated separately."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "www.openssh.org"
statements:
  - url: "https://www.openssh.org/releasenotes.html"
    title: "OpenSSH 10.6p2 release notes"
    published: "2026-11-05"
    accessed: "2026-12-03"
    quote: "enable the post-quantum hybrid signature scheme ssh-mldsa44-ed25519 as an allowed CA signature algorithm."
    publisher: "OpenSSH"
    kind: "release-notes"
  - url: "https://www.openssh.org/pq.html"
    title: "OpenSSH: Post-Quantum Cryptography"
    publisher: "OpenBSD"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0 (April 2022), initially via the sntrup761x25519-sha512 algorithm."
headline_scope: ssh-transport
scope_sources:
  - id: sshd-manual
    url: https://man.openbsd.org/sshd.8
    title: OpenBSD · sshd manual
    quote: listens for connections from clients
    published: null
    accessed: 2026-12-03
  - id: ssh-pq-default
    url: https://www.openssh.org/pq.html
    title: "OpenSSH: Post-Quantum Cryptography"
    quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
    published: null
    accessed: 2026-12-03
  - id: ssh-mlkem-preferred
    url: https://www.openssh.org/pq.html
    title: "OpenSSH: Post-Quantum Cryptography"
    quote: it was made the new default scheme in OpenSSH 10.0
    published: null
    accessed: 2026-12-03
  - id: ssh-10-6-signature
    url: https://www.openssh.org/releasenotes.html
    title: OpenSSH · release notes
    quote: enable hybrid post-quantum ssh-mldsa44-ed25519 signature algorithm
    published: null
    accessed: 2026-12-03
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/myproposal.h"
    title: "OpenSSH 10.6p1 shared client and server proposal list"
    published: null
    accessed: "2026-12-29"
    quote: "\"rsa-sha2-512,\" \\\n\t\"rsa-sha2-256,\" \\\n\t\"ssh-mldsa44-ed25519\""
  - id: "signatures-setup-2"
    url: "https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/ssh-keygen.1"
    title: "OpenSSH 10.6p1 automatic host key creation"
    published: null
    accessed: "2026-12-28"
    quote: "Generate host keys of all default key types (rsa, ecdsa, mldsa44-ed25519 and\ned25519) if they do not already exist."
  - id: "signatures-setup-3"
    url: "https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/sshd-auth.c"
    title: "OpenSSH 10.6p1 server host key inventory"
    published: null
    accessed: "2026-12-29"
    quote: "key = host_pubkeys[i];\n\t\tif (key == NULL)\n\t\t\tcontinue;"
  - id: "ssh-host-key-server"
    url: "https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/kexgen.c"
    title: "OpenSSH 10.6p1 server host signing"
    published: null
    accessed: "2026-12-29"
    quote: "kex->sign(ssh, server_host_private, server_host_public,"
scopes:
  - id: ssh-transport
    label: SSH transport
    operation: ssh
    plane: data
    applies_when: Stock OpenSSH sshd with default key exchange algorithms and a compatible peer.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - sshd-manual
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - ssh-pq-default
          - ssh-mlkem-preferred
          - sshd-manual
        note: OpenSSH defaults to a hybrid exchange from 9.0 and prefers ML-KEM from 10.0.
        since_version: "9.0"
        algorithm: sntrup761x25519-sha512; mlkem768x25519-sha256 preferred from 10.0
      - role: server
        capability: signatures
        status: pq-opt-in
        basis: primary
        source_refs:
          - ssh-10-6-signature
          - sshd-manual
          - signatures-setup
          - signatures-setup-2
          - signatures-setup-3
          - ssh-host-key-server
        note: "The server can offer ssh-mldsa44-ed25519 when it has a matching host key and its policy allows that algorithm. Supported installations can generate the key automatically."
        since_version: "10.6"
        algorithm: ssh-mldsa44-ed25519
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: standard/x25519
    constraint: Standalone Curve25519 alternate for SSH peers.
    usage: possible
    basis: declared
    relationship: fallback
    scope: Standalone Curve25519 alternate for SSH peers.
    source: https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/myproposal.h
---

OpenSSH 10.6 can offer a hybrid host signature with a matching server key. Key exchange is negotiated separately.

## Official statements

- [OpenSSH 10.6p2 release notes](<https://www.openssh.org/releasenotes.html>) · 2026-11-05
- [OpenSSH: Post-Quantum Cryptography](<https://www.openssh.org/pq.html>) · read 2026-12-03
