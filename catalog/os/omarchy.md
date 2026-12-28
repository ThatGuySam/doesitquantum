---
schema_version: 3
description: Omarchy is a Linux distribution built on Arch Linux.
description_source: https://github.com/basecamp/omarchy
latest_known_version: v4.6.1
latest_known_version_source: https://api.github.com/repos/omacom/omarchy/releases/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "omarchy"
name: "Omarchy"
kind: "os"
ecosystem: "os"
vendor: "Omarchy"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: pq-default
  since_version: null
  algorithm: X25519MLKEM768 (TLS), mlkem768x25519-sha256 (SSH)
  note: Verified on Omarchy 4.5.0-3 x86_64. OpenSSL 3.6.5-1 negotiated hybrid TLS 1.3 on loopback with default groups. OpenSSH 10.6p1-2 lists hybrid key exchange first in its client defaults. Remote peers must support the negotiated algorithm.
  sources:
    - url: https://omarchy.org/manual/updates/
      title: Omarchy Manual — Updates
      published: null
      accessed: 2026-12-09
      quote: New installations start here
    - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
      title: OpenSSL — TLS group defaults
      published: null
      accessed: 2026-12-03
      quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
    - url: https://www.openssh.org/pq.html
      title: OpenSSH — Post-Quantum Cryptography
      published: null
      accessed: 2026-12-03
      quote: it was made the new default scheme in OpenSSH 10.0
    - url: https://github.com/ThatGuySam/doesitquantum/blob/main/catalog/os/omarchy.md#local-verification
      title: Observed TLS negotiation and SSH client preference on Omarchy 4.5.0-3
      published: 2026-12-03
      accessed: 2026-12-03
      quote: "Negotiated TLS1.3 group: X25519MLKEM768"
signatures:
  status: "pq-opt-in"
  requires: [flag]
  since_version: null
  algorithm: "ML-DSA-65 (OpenSSL)"
  note: "Verified local signing and verification with an explicitly generated ML-DSA-65 key in OpenSSL. This capability applies to applications choosing that key type. OS package signing and SSH host authentication are outside this claim."
  sources:
    - url: "https://docs.openssl.org/3.6/man7/EVP_SIGNATURE-ML-DSA/"
      title: "OpenSSL 3.6 — ML-DSA signatures"
      published: null
      accessed: "2026-12-03"
      quote: "The ML-DSA-44, ML-DSA-65 and ML-DSA-87 EVP_PKEY implementations support key generation, and one-shot sign and verify"
    - url: "https://github.com/ThatGuySam/doesitquantum/blob/main/catalog/os/omarchy.md#local-verification"
      title: "Observed OpenSSL ML-DSA-65 signing on Omarchy 4.5.0-3"
      published: "2026-12-03"
      accessed: "2026-12-03"
      quote: "Signature Verified Successfully"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.6.0/doc/man1/openssl-genpkey.pod.in"
      title: "OpenSSL 3.6 genpkey example"
      published: null
      accessed: "2026-12-28"
      quote: "openssl genpkey -algorithm ML-DSA-65"
summary: "On Omarchy 4.5.0, OpenSSL and OpenSSH prefer hybrid key exchange with compatible peers. Applications can opt into ML-DSA signatures through OpenSSL."
last_verified: "2026-12-09"
confidence: "observed"
headline_scope: tls
scope_sources:
  - url: https://omarchy.org/manual/updates/
    title: Omarchy Manual — Updates
    published: null
    accessed: 2026-12-09
    quote: New installations start here
    id: key-exchange-1
  - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
    title: OpenSSL — TLS group defaults
    published: null
    accessed: 2026-12-03
    quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
    id: key-exchange-2
  - url: https://www.openssh.org/pq.html
    title: OpenSSH — Post-Quantum Cryptography
    published: null
    accessed: 2026-12-03
    quote: it was made the new default scheme in OpenSSH 10.0
    id: key-exchange-3
  - url: https://github.com/ThatGuySam/doesitquantum/blob/main/catalog/os/omarchy.md#local-verification
    title: Observed TLS negotiation and SSH client preference on Omarchy 4.5.0-3
    published: 2026-12-03
    accessed: 2026-12-03
    quote: "Negotiated TLS1.3 group: X25519MLKEM768"
    id: key-exchange-4
  - url: https://docs.openssl.org/3.6/man7/EVP_SIGNATURE-ML-DSA/
    title: OpenSSL 3.6 — ML-DSA signatures
    published: null
    accessed: 2026-12-03
    quote: The ML-DSA-44, ML-DSA-65 and ML-DSA-87 EVP_PKEY implementations support key generation, and one-shot sign and verify
    id: signatures-1
  - url: https://github.com/ThatGuySam/doesitquantum/blob/main/catalog/os/omarchy.md#local-verification
    title: Observed OpenSSL ML-DSA-65 signing on Omarchy 4.5.0-3
    published: 2026-12-03
    accessed: 2026-12-03
    quote: Signature Verified Successfully
    id: signatures-2
scopes:
  - id: tls
    label: Omarchy stock OpenSSL outbound TLS
    operation: tls
    plane: data
    applies_when: Omarchy 4.5.0 stable and applications using the documented OpenSSL defaults.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
      - signatures-1
      - signatures-2
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: The documented OpenSSL default group and recorded Omarchy handshake agree for the tested stock path.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-2
          - key-exchange-4
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: openssl
        target: tool/openssl
        version_constraint: OpenSSL 3.5 or later
        applies_when: Omarchy 4.5.0 stable and applications using the documented OpenSSL defaults.
        feature: OpenSSL default TLS group list
        source_refs:
          - key-exchange-2
        selection: selected
        evaluation:
          status: unresolved
          note: The catalog records the stock OpenSSL path. Verify the consuming application and build.
---

On Omarchy 4.5.0, OpenSSL and OpenSSH prefer hybrid key exchange with compatible peers. Applications can opt into ML-DSA signatures through OpenSSL.

## Local verification

Checked on December 3, 2026 with Omarchy 4.5.0-3, OpenSSL 3.6.5-1 and OpenSSH 10.6p1-2 on x86_64.

- A loopback connection between OpenSSL `s_client` and `s_server` using default group settings reported `Negotiated TLS1.3 group: X25519MLKEM768`.
- `ssh -G -F /dev/null localhost` listed `mlkem768x25519-sha256` first under `kexalgorithms`. This checks the client preference.
- An ephemeral key generated with `openssl genpkey -algorithm ML-DSA-65` signed a test message. OpenSSL verified it with the corresponding public key and reported `Signature Verified Successfully`.
