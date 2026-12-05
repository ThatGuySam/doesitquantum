---
schema_version: 3
description: strongSwan implements IPsec VPNs and the IKE protocols.
description_source: https://github.com/strongswan/strongswan
latest_known_version: 6.1.0
latest_known_version_source: https://api.github.com/repos/strongswan/strongswan/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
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
  since_version: "6.0.0"
  algorithm: "ML-KEM plus classical IKEv2 KE"
  note: "Configure an additional IKE proposal such as x25519-ke1_mlkem768 on both gateways."
  sources:
    - url: "https://www.strongswan.org/blog/2024/12/03/strongswan-6.0.0-released.html"
      title: "strongSwan - strongSwan 6.0.0 Released"
      published: "2024-12-03"
      accessed: "2026-12-03"
      quote: "x25519-ke1_mlkem768 adds ML-KEM-768 as additional key exchange method"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Current stable is 6.1.0; development NEWS lists ML-DSA for 6.2.0."
  sources:
    - url: "https://www.strongswan.org/download.html"
      title: "strongSwan - Download"
      published: null
      accessed: "2026-12-03"
      quote: "Current Release Version: 6.1.0"
    - url: "https://raw.githubusercontent.com/strongswan/strongswan/master/NEWS"
      title: "raw.githubusercontent.com/strongswan/strongswan/master/NEWS"
      published: null
      accessed: "2026-12-03"
      quote: "Added support for ML-DSA via the botan, ml, openssl, pkcs11 and wolfssl plugins."
summary: "Check the IKE proposal, loaded plugins and certificate authentication separately."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "www.strongswan.org"
  - "raw.githubusercontent.com/strongswan"
statements:
  - url: "https://www.strongswan.org/blog/2024/12/03/strongswan-6.0.0-released.html"
    title: "strongSwan 6.0.0 release announcement"
    published: "2024-12-03"
    accessed: "2026-12-03"
    quote: "support for multiple classic and post-quantum key exchanges, supports ML-KEM, changes default crypto plugins"
    publisher: "strongSwan"
    kind: "release-notes"
  - url: "https://raw.githubusercontent.com/strongswan/strongswan/master/NEWS"
    title: "strongSwan development changelog for 6.2.0"
    published: null
    accessed: "2026-12-03"
    quote: "Added support for ML-DSA via the botan, ml, openssl, pkcs11 and wolfssl"
    publisher: "strongSwan"
    kind: "roadmap"
headline_scope: ikev2
scope_sources:
  - url: https://www.strongswan.org/blog/2024/12/03/strongswan-6.0.0-released.html
    title: strongSwan - strongSwan 6.0.0 Released
    published: '2024-12-03'
    accessed: '2026-12-03'
    quote: x25519-ke1_mlkem768 adds ML-KEM-768 as additional key exchange method
    id: key-exchange-1
  - url: https://www.strongswan.org/download.html
    title: strongSwan - Download
    published: null
    accessed: '2026-12-03'
    quote: 'Current Release Version: 6.1.0'
    id: signatures-1
  - url: https://raw.githubusercontent.com/strongswan/strongswan/master/NEWS
    title: raw.githubusercontent.com/strongswan/strongswan/master/NEWS
    published: null
    accessed: '2026-12-03'
    quote: Added support for ML-DSA via the botan, ml, openssl, pkcs11 and wolfssl plugins.
    id: signatures-2
  - id: ike-providers
    url: https://docs.strongswan.org/docs/6.0/news/whatsNew.html
    title: strongSwan 6.0 cryptographic plugins
    quote: ML-KEM is also supported via Botan
    published: null
    accessed: '2026-12-03'
  - id: ike-provider-table
    url: https://docs.strongswan.org/docs/latest/config/proposals.html
    title: strongSwan IKE provider table
    quote: OpenSSL or AWS-LC crypto library
    published: null
    accessed: '2026-12-03'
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

Check the IKE proposal, loaded plugins and certificate authentication separately.

## Official statements

- [strongSwan 6.0.0 release announcement](<https://www.strongswan.org/blog/2024/12/03/strongswan-6.0.0-released.html>) · 2024-12-03
- [strongSwan development changelog for 6.2.0](<https://raw.githubusercontent.com/strongswan/strongswan/master/NEWS>) · read 2026-12-03
