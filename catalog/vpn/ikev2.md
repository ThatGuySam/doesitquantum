---
schema_version: 3
description: IKEv2 negotiates keys and security settings for IPsec connections.
description_source: https://www.rfc-editor.org/rfc/rfc9370.txt
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "ikev2"
name: "IPsec / IKEv2"
kind: "protocol"
ecosystem: "vpn"
vendor: "IETF"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  requires: [setting]
  since_version: null
  algorithm: "ML-KEM with classical KE"
  note: "RFC 9370 permits additional exchanges and RFC 8784 separately permits preshared keys."
  sources:
    - url: "https://www.rfc-editor.org/rfc/rfc9370.txt"
      title: "IETF RFC 9370"
      published: null
      accessed: "2026-12-03"
      quote: "allow multiple key exchanges to take place while computing a shared secret"
    - url: "https://www.strongswan.org/blog/2024/12/03/strongswan-6.0.0-released.html"
      title: "strongSwan - strongSwan 6.0.0 Released"
      published: "2024-12-03"
      accessed: "2026-12-03"
      quote: "supports ML-KEM"
    - url: "https://raw.githubusercontent.com/strongswan/strongswan/6.2.0/testing/tests/botan/rw-ml-kem-dsa/hosts/carol/etc/swanctl/swanctl.conf"
      title: "strongSwan 6.2.0 IKEv2 hybrid proposal example"
      published: null
      accessed: "2026-12-28"
      quote: "proposals = aes128-sha256-ecp384-ke1_mlkem768"
signatures:
  status: pq-opt-in
  requires: [setting]
  since_version: strongSwan 6.2.0
  algorithm: ML-DSA or composite ML-DSA
  note: strongSwan 6.2.0 ships ML-DSA IKEv2 authentication and composite signatures. Provision compatible certificates, configure public-key authentication at both peers, and load an implementation plugin. The protocol entry rates that documented deployment path. IETF PQ signature authentication standardization is tracked separately.
  sources:
    - url: https://www.strongswan.org/blog/2026/12/07/strongswan-6.2.0-released.html
      title: strongSwan 6.2.0 release notes
      published: null
      accessed: 2026-12-11
      quote: Support for ML-DSA (FIPS 204) has been added for X.509 certificates and IKEv2 authentication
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
summary: IKEv2 supports optional additional key exchanges under RFC 9370. strongSwan 6.2.0 also supports ML-DSA authentication with compatible credentials and peers.
last_verified: 2026-12-11
confidence: "primary"
headline_scope: ikev2
scope_sources:
  - url: https://www.rfc-editor.org/rfc/rfc9370.txt
    title: IETF RFC 9370
    published: null
    accessed: 2026-12-03
    quote: allow multiple key exchanges to take place while computing a shared secret
    id: key-exchange-1
  - url: https://www.strongswan.org/blog/2024/12/03/strongswan-6.0.0-released.html
    title: strongSwan - strongSwan 6.0.0 Released
    published: 2024-12-03
    accessed: 2026-12-03
    quote: supports ML-KEM
    id: key-exchange-2
  - url: https://www.ietf.org/archive/id/draft-ietf-ipsecme-ikev2-pqc-auth-12.html
    title: Signature Authentication in the Internet Key Exchange Version 2 (IKEv2) using PQC
    published: null
    accessed: 2026-12-03
    quote: Stateless Hash-Based Digital Signatures (SLH-DSA), can be employed as authentication methods within the IKEv2 protocol
    id: signatures-1
  - id: search-signatures-1
    url: https://www.strongswan.org/blog/2026/12/07/strongswan-6.2.0-released.html
    title: strongSwan 6.2.0 release notes
    published: null
    accessed: 2026-12-11
    quote: Support for ML-DSA (FIPS 204) has been added for X.509 certificates and IKEv2 authentication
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
    label: IKEv2 with an additional ML-KEM exchange
    operation: ikev2
    plane: data
    applies_when: Two IKEv2 gateways configured to use compatible additional key exchanges and ML-KEM.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - search-signatures-1
    claims:
      - role: peer
        capability: key_exchange
        status: pq-opt-in
        note: RFC 9370 permits additional exchanges and RFC 8784 separately permits preshared keys.
        basis: primary
        since_version: null
        algorithm: ML-KEM with classical KE
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-setup
      - role: peer
        capability: signatures
        status: pq-opt-in
        note: strongSwan 6.2.0 ships ML-DSA IKEv2 authentication and composite signatures. Provision compatible certificates, configure public-key authentication at both peers, and load an implementation plugin. The protocol entry rates that documented deployment path. IETF PQ signature authentication standardization is tracked separately.
        basis: primary
        since_version: strongSwan 6.2.0
        algorithm: ML-DSA or composite ML-DSA
        source_refs:
          - search-signatures-1
          - signatures-setup
          - signatures-setup-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

IKEv2 supports optional additional key exchanges under RFC 9370. strongSwan 6.2.0 also supports ML-DSA authentication with compatible credentials and peers.
