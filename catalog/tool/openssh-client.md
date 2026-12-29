---
schema_version: 3
description: The OpenSSH client connects to remote systems and can forward traffic over SSH.
description_source: https://www.openssh.org/pq.html
latest_known_version: "10.6"
latest_known_version_source: https://www.openssh.org/releasenotes.html
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "openssh-client"
name: "OpenSSH client"
kind: "app"
ecosystem: "tool"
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
  note: "OpenSSH 10.4 required configuration for its experimental scheme. In supported 10.6 builds the client can verify ssh-mldsa44-ed25519 with the server’s hybrid host key. Classical raw keys precede the raw hybrid in the default list. Client preferences and known hosts can change the order."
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
summary: "OpenSSH prefers hybrid key exchange from 9.0. Hybrid host authentication in 10.6 depends on the server key and client preferences."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "www.openssh.org"
statements:
  - url: "https://www.openssh.org/pq.html"
    title: "OpenSSH: Post-Quantum Cryptography"
    publisher: "OpenBSD"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0 (April 2022), initially via the sntrup761x25519-sha512 algorithm."
headline_scope: ssh-transport
scope_sources:
  - id: ssh-manual
    url: https://man.openbsd.org/ssh.1
    title: OpenBSD · ssh manual
    quote: OpenSSH remote login client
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
scopes:
  - id: ssh-transport
    label: SSH transport
    operation: ssh
    plane: data
    applies_when: Stock OpenSSH ssh with default key exchange algorithms and a compatible peer.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - ssh-manual
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - ssh-pq-default
          - ssh-mlkem-preferred
          - ssh-manual
        note: OpenSSH defaults to a hybrid exchange from 9.0 and prefers ML-KEM from 10.0.
        since_version: "9.0"
        algorithm: sntrup761x25519-sha512; mlkem768x25519-sha256 preferred from 10.0
      - role: client
        capability: signatures
        status: pq-opt-in
        basis: primary
        source_refs:
          - ssh-10-6-signature
          - ssh-manual
          - signatures-setup
          - signatures-setup-2
          - ssh-host-key-client
        note: "The client verifies the server’s hybrid host signature. The server needs the matching host key. Client preferences and known hosts affect selection."
        since_version: "10.6"
        algorithm: ssh-mldsa44-ed25519
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: homebrew/ldns
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/openssh.json
    basis: declared
  - target: homebrew/libfido2
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/openssh.json
    basis: declared
  - target: standard/x25519
    constraint: Standalone Curve25519 alternate for SSH peers.
    usage: possible
    basis: declared
    relationship: fallback
    scope: Standalone Curve25519 alternate for SSH peers.
    source: https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/myproposal.h
  - target: tool/openssl
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/openssh.json
    basis: declared
---

OpenSSH prefers hybrid key exchange from 9.0. Hybrid host authentication in 10.6 depends on the server key and client preferences.

## Official statements

- [OpenSSH: Post-Quantum Cryptography](<https://www.openssh.org/pq.html>) · read 2026-12-03
