---
schema_version: 3
description: SSH is a protocol for secure remote login and other network services.
description_source: https://www.openssh.org/pq.html
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "ssh"
name: "SSH"
kind: "protocol"
ecosystem: "tool"
vendor: "IETF"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "9.0"
  algorithm: "sntrup761x25519-sha512 or mlkem768x25519-sha256"
  note: "OpenSSH enables hybrid SSH key exchange by default since 9.0. The negotiated method also depends on the peer."
  sources:
    - url: "https://www.openssh.org/pq.html"
      title: "OpenSSH Post-Quantum Cryptography"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ssh-mldsa44-ed25519"
  note: "Supported OpenSSH 10.6 builds enable ssh-mldsa44-ed25519. The server needs a matching host key and both peers must allow the algorithm. The default list puts raw classical keys before the raw hybrid. Known hosts and client preferences affect selection."
  requires:
    - signing-key
  sources:
    - url: "https://www.openssh.org/releasenotes.html"
      title: "OpenSSH: Release Notes"
      published: null
      accessed: "2026-12-03"
      quote: "enable hybrid post-quantum ssh-mldsa44-ed25519 signature algorithm"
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
    - url: "https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/ssh_config.5"
      title: "OpenSSH 10.6p1 client host key preference"
      published: null
      accessed: "2026-12-28"
      quote: "If hostkeys are known for the destination host then this default is modified\nto prefer their algorithms."
    - url: "https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/kexgen.c"
      title: "OpenSSH 10.6p1 client host verification"
      published: null
      accessed: "2026-12-29"
      quote: "sshkey_verify(server_host_key, signature, slen, hash, hashlen,"
    - url: "https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/kexgen.c"
      title: "OpenSSH 10.6p1 server host signing"
      published: null
      accessed: "2026-12-29"
      quote: "kex->sign(ssh, server_host_private, server_host_public,"
summary: "OpenSSH offers hybrid key exchange by default from 9.0. Hybrid host authentication in 10.6 also needs a matching server key."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: ssh
scope_sources:
  - url: https://www.openssh.org/pq.html
    title: OpenSSH Post-Quantum Cryptography
    published: null
    accessed: '2026-12-03'
    quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
    id: key-exchange-1
  - url: https://www.openssh.org/releasenotes.html
    title: 'OpenSSH: Release Notes'
    published: null
    accessed: '2026-12-03'
    quote: enable hybrid post-quantum ssh-mldsa44-ed25519 signature algorithm
    id: signatures-1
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
  - id: "signatures-setup-4"
    url: "https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/ssh_config.5"
    title: "OpenSSH 10.6p1 client host key preference"
    published: null
    accessed: "2026-12-28"
    quote: "If hostkeys are known for the destination host then this default is modified\nto prefer their algorithms."
  - id: "ssh-host-key-client"
    url: "https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/kexgen.c"
    title: "OpenSSH 10.6p1 client host verification"
    published: null
    accessed: "2026-12-29"
    quote: "sshkey_verify(server_host_key, signature, slen, hash, hashlen,"
  - id: "ssh-host-key-server"
    url: "https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/kexgen.c"
    title: "OpenSSH 10.6p1 server host signing"
    published: null
    accessed: "2026-12-29"
    quote: "kex->sign(ssh, server_host_private, server_host_public,"
scopes:
  - id: ssh
    label: OpenSSH-based protocol transport
    operation: ssh
    plane: data
    applies_when: OpenSSH 9.0 or later with unchanged KexAlgorithms and a compatible peer. Other SSH implementations have separate defaults.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: OpenSSH enables hybrid SSH key exchange by default since 9.0. The negotiated method also depends on the peer.
        basis: primary
        since_version: '9.0'
        algorithm: sntrup761x25519-sha512 or mlkem768x25519-sha256
        source_refs:
          - key-exchange-1
      - role: client
        capability: signatures
        status: pq-opt-in
        note: "The client verifies the server’s hybrid host signature. The server needs the matching host key. Client preferences and known hosts affect selection."
        basis: primary
        since_version: null
        algorithm: ssh-mldsa44-ed25519
        source_refs:
          - signatures-1
          - signatures-setup
          - signatures-setup-2
          - signatures-setup-3
          - signatures-setup-4
          - ssh-host-key-client
      - role: server
        capability: key_exchange
        status: pq-default
        note: OpenSSH enables hybrid SSH key exchange by default since 9.0. The negotiated method also depends on the peer.
        basis: primary
        since_version: '9.0'
        algorithm: sntrup761x25519-sha512 or mlkem768x25519-sha256
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: pq-opt-in
        note: "The server can offer ssh-mldsa44-ed25519 when it has a matching host key and its policy allows that algorithm. Supported installations can generate the key automatically."
        basis: primary
        since_version: null
        algorithm: ssh-mldsa44-ed25519
        source_refs:
          - signatures-1
          - signatures-setup
          - signatures-setup-2
          - signatures-setup-3
          - signatures-setup-4
          - ssh-host-key-server
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

OpenSSH offers hybrid key exchange by default from 9.0. Hybrid host authentication in 10.6 also needs a matching server key.
