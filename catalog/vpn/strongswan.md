---
schema_version: 3
description: strongSwan implements IPsec VPNs and the IKE protocols.
description_source: https://github.com/strongswan/strongswan
latest_known_version: 6.2.0
latest_known_version_source: https://www.strongswan.org/download.html
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "strongswan"
name: "strongSwan"
kind: "app"
ecosystem: "vpn"
vendor: "strongSwan Project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  requires: [setting]
  since_version: "6.0.0"
  algorithm: "ML-KEM plus classical IKEv2 KE"
  note: "Configure an additional IKE proposal such as x25519-ke1_mlkem768 on both gateways."
  sources:
    - url: "https://www.strongswan.org/blog/2024/12/03/strongswan-6.0.0-released.html"
      title: "strongSwan - strongSwan 6.0.0 Released"
      published: "2024-12-03"
      accessed: "2026-12-03"
      quote: "x25519-ke1_mlkem768 adds ML-KEM-768 as additional key exchange method"
    - url: "https://raw.githubusercontent.com/strongswan/strongswan/6.2.0/testing/tests/botan/rw-ml-kem-dsa/hosts/carol/etc/swanctl/swanctl.conf"
      title: "strongSwan 6.2.0 IKEv2 hybrid proposal example"
      published: null
      accessed: "2026-12-28"
      quote: "proposals = aes128-sha256-ecp384-ke1_mlkem768"
signatures:
  status: pq-opt-in
  requires: [setting]
  since_version: 6.2.0
  algorithm: ML-DSA; RFC 10073 composite ML-DSA with Ed25519/ECDSA
  note: strongSwan 6.2.0 (2026-12-07) authenticates IKEv2 with ML-DSA certificates via the botan, ml, openssl (OpenSSL 3.5+ or AWS-LC 5.6.0+), pkcs11 and wolfssl plugins; the compsigs plugin adds composite signatures. Both peers need ML-DSA certificates, and charon.max_packet may need raising.
  sources:
    - url: https://www.strongswan.org/blog/2026/12/07/strongswan-6.2.0-released.html
      title: strongSwan 6.2.0 Released
      published: 2026-12-07
      accessed: 2026-12-09
      quote: Support for ML-DSA (FIPS 204) has been added for X.509 certificates and IKEv2 authentication
    - url: https://raw.githubusercontent.com/strongswan/strongswan/6.2.0/NEWS
      title: strongSwan 6.2.0 NEWS
      published: 2026-12-07
      accessed: 2026-12-09
      quote: Added support for ML-DSA via the botan, ml, openssl, pkcs11 and wolfssl plugins.
    - url: "https://raw.githubusercontent.com/strongswan/strongswan/6.2.0/testing/tests/botan/rw-ml-kem-dsa/hosts/carol/etc/swanctl/swanctl.conf"
      title: "strongSwan 6.2.0 IKEv2 authentication configuration"
      published: null
      accessed: "2026-12-28"
      quote: "auth = pubkey certs = carolCert.pem"
    - url: "https://raw.githubusercontent.com/strongswan/strongswan/6.2.0/testing/tests/botan/rw-ml-kem-dsa/description.txt"
      title: "strongSwan 6.2.0 IKEv2 example certificate type"
      published: null
      accessed: "2026-12-28"
      quote: "authentication is based on <b>ML-DSA</b>-type X.509 certificates"
summary: strongSwan 6.0+ supports opt-in hybrid ML-KEM IKEv2 key exchange. 6.2+ adds ML-DSA certificate authentication. Configure both peers, supporting plugins and certificates. Large signatures may require a higher packet limit.
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "www.strongswan.org"
  - "raw.githubusercontent.com/strongswan"
statements:
  - url: https://www.strongswan.org/blog/2026/12/07/strongswan-6.2.0-released.html
    title: strongSwan 6.2.0 release announcement
    published: 2026-12-07
    accessed: 2026-12-09
    quote: Support for ML-DSA (FIPS 204) has been added for X.509 certificates and IKEv2 authentication
    publisher: strongSwan
    kind: release-notes
  - url: https://raw.githubusercontent.com/strongswan/strongswan/6.2.0/NEWS
    title: strongSwan 6.2.0 NEWS
    published: 2026-12-07
    accessed: 2026-12-09
    quote: Added support for ML-DSA via the botan, ml, openssl, pkcs11 and wolfssl plugins.
    publisher: strongSwan
    kind: release-notes
  - url: https://www.strongswan.org/blog/2024/12/03/strongswan-6.0.0-released.html
    title: strongSwan 6.0.0 release announcement
    published: 2024-12-03
    accessed: 2026-12-03
    quote: support for multiple classic and post-quantum key exchanges, supports ML-KEM, changes default crypto plugins
    publisher: strongSwan
    kind: release-notes
headline_scope: ikev2
scope_sources:
  - url: https://www.strongswan.org/blog/2024/12/03/strongswan-6.0.0-released.html
    title: strongSwan - strongSwan 6.0.0 Released
    published: 2024-12-03
    accessed: 2026-12-03
    quote: x25519-ke1_mlkem768 adds ML-KEM-768 as additional key exchange method
    id: key-exchange-1
  - id: signatures-1
    url: https://www.strongswan.org/blog/2026/12/07/strongswan-6.2.0-released.html
    title: strongSwan 6.2.0 Released
    published: 2026-12-07
    accessed: 2026-12-09
    quote: Support for ML-DSA (FIPS 204) has been added for X.509 certificates and IKEv2 authentication
  - id: signatures-2
    url: https://raw.githubusercontent.com/strongswan/strongswan/6.2.0/NEWS
    title: strongSwan 6.2.0 NEWS
    published: 2026-12-07
    accessed: 2026-12-09
    quote: Added support for ML-DSA via the botan, ml, openssl, pkcs11 and wolfssl plugins.
  - id: ike-providers
    url: https://docs.strongswan.org/docs/6.0/news/whatsNew.html
    title: strongSwan 6.0 cryptographic plugins
    quote: ML-KEM is also supported via Botan
    published: null
    accessed: 2026-12-03
  - id: ike-provider-table
    url: https://docs.strongswan.org/docs/latest/config/proposals.html
    title: strongSwan IKE provider table
    quote: OpenSSL or AWS-LC crypto library
    published: null
    accessed: 2026-12-03
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/strongswan/strongswan/6.2.0/testing/tests/botan/rw-ml-kem-dsa/hosts/carol/etc/swanctl/swanctl.conf"
    title: "strongSwan 6.2.0 IKEv2 hybrid proposal example"
    published: null
    accessed: "2026-12-28"
    quote: "proposals = aes128-sha256-ecp384-ke1_mlkem768"
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/strongswan/strongswan/6.2.0/testing/tests/botan/rw-ml-kem-dsa/hosts/carol/etc/swanctl/swanctl.conf"
    title: "strongSwan 6.2.0 IKEv2 authentication configuration"
    published: null
    accessed: "2026-12-28"
    quote: "auth = pubkey certs = carolCert.pem"
  - id: "signatures-setup-2"
    url: "https://raw.githubusercontent.com/strongswan/strongswan/6.2.0/testing/tests/botan/rw-ml-kem-dsa/description.txt"
    title: "strongSwan 6.2.0 IKEv2 example certificate type"
    published: null
    accessed: "2026-12-28"
    quote: "authentication is based on <b>ML-DSA</b>-type X.509 certificates"
scopes:
  - id: ikev2
    label: strongSwan IKEv2 additional ML-KEM exchange
    operation: ikev2
    plane: data
    applies_when: Two gateways using compatible strongSwan IKEv2 proposals and a loaded ML-KEM implementation.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - signatures-2
      - ike-providers
      - ike-provider-table
    claims:
      - role: peer
        capability: key_exchange
        status: pq-opt-in
        note: Configure an additional IKE proposal such as x25519-ke1_mlkem768 on both gateways.
        basis: primary
        since_version: 6.0.0
        algorithm: ML-KEM plus classical IKEv2 KE
        source_refs:
          - key-exchange-1
          - key-exchange-setup
      - role: peer
        capability: signatures
        status: pq-opt-in
        note: Configure ML-DSA (or composite) certificates and IKEv2 public-key authentication with a capable plugin on both gateways.
        basis: primary
        since_version: 6.2.0
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-setup
          - signatures-setup-2
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: peer
        capability: key_exchange
        group: ike-kem
        target: tool/botan
        version_constraint: Compatible plugin in the installed strongSwan build
        applies_when: Two gateways using compatible strongSwan IKEv2 proposals and a loaded ML-KEM implementation.
        feature: ML-KEM provider plugin
        source_refs:
          - ike-providers
          - ike-provider-table
        selection: eligible
        evaluation:
          status: unresolved
          note: This is an eligible provider. The built-in ml plugin is another option.
      - id: requirement-2
        role: peer
        capability: key_exchange
        group: ike-kem
        target: tool/wolfssl
        version_constraint: Compatible plugin in the installed strongSwan build
        applies_when: Two gateways using compatible strongSwan IKEv2 proposals and a loaded ML-KEM implementation.
        feature: ML-KEM provider plugin
        source_refs:
          - ike-providers
          - ike-provider-table
        selection: eligible
        evaluation:
          status: unresolved
          note: This is an eligible provider. The built-in ml plugin is another option.
      - id: requirement-3
        role: peer
        capability: key_exchange
        group: ike-kem
        target: tool/openssl
        version_constraint: Compatible plugin in the installed strongSwan build
        applies_when: Two gateways using compatible strongSwan IKEv2 proposals and a loaded ML-KEM implementation.
        feature: ML-KEM provider plugin
        source_refs:
          - ike-providers
          - ike-provider-table
        selection: eligible
        evaluation:
          status: unresolved
          note: This is an eligible provider. The built-in ml plugin is another option.
      - id: requirement-4
        role: peer
        capability: key_exchange
        group: ike-kem
        target: tool/aws-lc
        version_constraint: Compatible plugin in the installed strongSwan build
        applies_when: Two gateways using compatible strongSwan IKEv2 proposals and a loaded ML-KEM implementation.
        feature: ML-KEM provider plugin
        source_refs:
          - ike-providers
          - ike-provider-table
        selection: eligible
        evaluation:
          status: unresolved
          note: This is an eligible provider. The built-in ml plugin is another option.
---

strongSwan 6.0+ supports opt-in hybrid ML-KEM IKEv2 key exchange. 6.2+ adds ML-DSA certificate authentication. Configure both peers, supporting plugins and certificates. Large signatures may require a higher packet limit.

## Official statements

- [strongSwan 6.2.0 release announcement](<https://www.strongswan.org/blog/2026/12/07/strongswan-6.2.0-released.html>) · 2026-12-07
- [strongSwan 6.2.0 NEWS](<https://raw.githubusercontent.com/strongswan/strongswan/6.2.0/NEWS>) · 2026-12-07
- [strongSwan 6.0.0 release announcement](<https://www.strongswan.org/blog/2024/12/03/strongswan-6.0.0-released.html>) · 2024-12-03
