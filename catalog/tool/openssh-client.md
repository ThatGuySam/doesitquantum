---
schema_version: 1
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
  note: "10.4 required explicit algorithm configuration; 10.6 enables the renamed scheme, with classical keys still preferred in ordinary host-key order."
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
summary: "Check both the selected host key algorithm and the SSH key exchange."
last_verified: "2026-12-03"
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
---

Check both the selected host key algorithm and the SSH key exchange.

## Official statements

- [OpenSSH: Post-Quantum Cryptography](<https://www.openssh.org/pq.html>) · read 2026-12-03
